//You can edit ALL of the code here

function setup() {
  const allEpisodes = getAllEpisodes();
  makePageForEpisodes(allEpisodes);
}

function makePageForEpisodes(episodeList) {
  const rootElem = document.getElementById("root");
  const episodeTemplate = document.getElementById("episode_template");
  episodeList.forEach((episode) => {
    const clone = episodeTemplate.content.cloneNode(true);
    clone.querySelector("h2").textContent = episode.name;
    clone.querySelector("h3").textContent =
      `S${String(episode.season).padStart(2, "0")}E${String(episode.number).padStart(2, "0")}`;
    clone.querySelector("img").src = episode.image.medium;
    clone.querySelector("p").innerHTML = episode.summary;
    rootElem.appendChild(clone);
  });
}

window.onload = setup;
