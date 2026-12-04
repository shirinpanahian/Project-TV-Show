//You can edit ALL of the code here
const state = {
  allEpisodes: [],
  searchTerm: "",
};

function setup() {
  state.allEpisodes = getAllEpisodes();
  render();
}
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

  return cloneTemplate;
}
function render() {
  console.log(state.allEpisodes, "<..........");
  console.log(state.searchTerm, "<........");
  const filteredFilms = state.allEpisodes.filter(function (episodeList) {
    return (
      episodeList.name.toLowerCase().includes(state.searchTerm) ||
      episodeList.summary.toLowerCase().includes(state.searchTerm)
    );
  });
  filteredOutput.textContent = `Displaying ${filteredFilms.length} of ${state.allEpisodes.length}`;

  const filmCards = filteredFilms.map(function (episodeList) {
    return makePageForEpisodes(episodeList);
  });

  rootElem.append(...filmCards);
}

searchInput.addEventListener("keyup", function () {
  state.searchTerm = searchInput.value.toLowerCase().trim();
  rootElem.innerHTML = "";
  render();
});

window.onload = setup;
