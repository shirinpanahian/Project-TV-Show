//You can edit ALL of the code here
const state = {
  allEpisodes: [],
  searchTerm: "",
};

function setup() {
  state.allEpisodes = getAllEpisodes();
  render();

  searchInput.addEventListener("keyup", function () {
    state.searchTerm = searchInput.value.toLowerCase().trim();
    render();
  });

  const selectFilm = document.getElementById("select-item");
  state.allEpisodes.forEach((film) => {
    const seasonNumber = String(film.season).padStart(2, "0");
    const episodeNumber = String(film.number).padStart(2, "0");
    let option = document.createElement("option");
    option.value = film.id;
    option.textContent = `S${seasonNumber}E${episodeNumber} - ${film.name}`;
    selectFilm.appendChild(option);
  });
  render();
  selectFilm.addEventListener("change", selectedFilm);
}
const selectFilm = document.getElementById("select-item");
const rootElem = document.getElementById("root");
const episodePage = document.getElementById("episode-page");
const searchInput = document.getElementById("search-item");
const episodeTemplate = document.getElementById("episode-template");
const filteredOutput = document.getElementById("filtered-output");

function makePageForEpisodes(episodeList) {
  const seasonNumber = String(episodeList.season).padStart(2, "0");
  const episodeNumber = String(episodeList.number).padStart(2, "0");
  const cloneTemplate = episodeTemplate.content.cloneNode(true);
  cloneTemplate.querySelector("h2").textContent =
    `${episodeList.name} - S${seasonNumber}E${episodeNumber}`;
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

window.onload = setup;
