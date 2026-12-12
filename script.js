const state = {
  allEpisodes: [],
  searchTerm: "",
};

const cache = {};

const selectFilm = document.getElementById("select-item");
const rootElem = document.getElementById("root");
const episodePage = document.getElementById("episode-page");
const searchInput = document.getElementById("search-item");
const episodeTemplate = document.getElementById("episode-template");
const filteredOutput = document.getElementById("filtered-output");

// Fetch data and save it in cache
function fetchWithCache(url) {
  if (!cache[url]) {
    cache[url] = fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `Request to ${url} failed with status ${response.status}`,
          );
        }
        return response.json();
      })
      .catch((error) => {
        delete cache[url];
        throw error;
      });
  }

  return cache[url];
}

// Get all episodes
async function getAllEpisodes() {
  const url = "https://api.tvmaze.com/shows/82/episodes";
  return await fetchWithCache(url);
}

// Setup the application
async function setup() {
  const status = document.getElementById("status");
  try {
    state.allEpisodes = await getAllEpisodes();
    status.style.display = "none"; //hide the message
    pouplateSelect();
    render();
  } catch (error) {
    status.textContent = "Oops! Something went wrong. Please try again later.";
    console.error("Failed to load episodes:", error);
  }
}

function pouplateSelect() {
  state.allEpisodes.forEach((episode) => {
    const option = document.createElement("option");
    option.value = episode.id;
    option.textContent = `${formatEpisodeCode(episode)} - ${episode.name}`;
    selectFilm.appendChild(option);
  });
}

// Create an episode card
function makePageForEpisodes(episodeList) {
  const cloneTemplate = episodeTemplate.content.cloneNode(true);

  cloneTemplate.querySelector("h2").textContent =
    `${formatEpisodeCode(episodeList)} - ${episodeList.name}`;

  cloneTemplate.querySelector("img").src = episodeList.image.medium;

  cloneTemplate.querySelector("p").innerHTML = episodeList.summary;

  const section = cloneTemplate.querySelector("section");
  section.id = episodeList.id;

  return cloneTemplate;
}
selectFilm.addEventListener("change", selectedFilm);
// Select an episode from dropdown
function selectedFilm() {
  const selectedId = selectFilm.value;
  const filmCard = document.getElementById(selectedId);

  filmCard?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}
searchInput.addEventListener("keyup", function () {
  state.searchTerm = searchInput.value.toLowerCase().trim();
  render();
});

// Render episodes
function render() {
  rootElem.innerHTML = "";

  const filteredFilms = state.allEpisodes.filter(function (episode) {
    return (
      episode.name.toLowerCase().includes(state.searchTerm) ||
      episode.summary.toLowerCase().includes(state.searchTerm)
    );
  });

  filteredOutput.textContent = `Displaying ${filteredFilms.length} of ${state.allEpisodes.length}`;

  const filmCards = filteredFilms.map(function (episode) {
    return makePageForEpisodes(episode);
  });

  rootElem.append(...filmCards);
}

// Format episode code
function formatEpisodeCode(episode) {
  const season = String(episode.season).padStart(2, "0");
  const number = String(episode.number).padStart(2, "0");

  return `S${season}E${number}`;
}

window.onload = setup;
