//You can edit ALL of the code here
const state = {
  allEpisodes: [],
  searchTerm: "",
};
const cache ={};

async function fetchWithCache(url) {
if (!cache[url]){
cache([url]) = fetch(url).response(() =>{
  if(!response.ok){
    throw Error(`Request to ${url} failed with status ${response.status}`,);
  }
  return response.json();
} );
return cache[url];
}
}

async function getAllEpisodes() {
  const url = "https://api.tvmaze.com/shows/82/episodes";

  return await fetchWithCache(url);
}


async function setup() {
  try {
    state.allEpisodes = await getAllEpisodes();

    render();

    state.allEpisodes.forEach((episode) => {
      const option = document.createElement("option");
      option.value = episode.id;
      option.textContent = `${formatEpisodeCode(episode)} - ${episode.name}`;
      selectFilm.appendChild(option);
    });

    searchInput.addEventListener("keyup", function () {
      state.searchTerm = searchInput.value.toLowerCase().trim();
      render();
    });

    selectFilm.addEventListener("change", selectedFilm);

  } catch (error) {
    console.error("Failed to load episodes:", error);
  }
}

const selectFilm = document.getElementById("select-item");
const rootElem = document.getElementById("root");
const episodePage = document.getElementById("episode-page");
const searchInput = document.getElementById("search-item");
const episodeTemplate = document.getElementById("episode-template");
const filteredOutput = document.getElementById("filtered-output");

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
function selectedFilm() {
  const selectedId = selectFilm.value;
  const filmCard = document.getElementById(selectedId);
  filmCard?.scrollIntoView({ behavior: "smooth", block: "center" });
}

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




function formatEpisodeCode(episode) {
  const season = String(episode.season).padStart(2, "0");
  const number = String(episode.number).padStart(2, "0");

  return `S${season}E${number}`;
}

window.onload = setup;
