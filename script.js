//You can edit ALL of the code here
function setup() {
  const allEpisodes = getAllEpisodes();
  makePageForEpisodes(allEpisodes);
}

function pad(num) {
  // this will pad to two digits
  return String(num).padStart(2, "0");
}

function episodeCode(episode) {
  // this will give the episode and season the format
  return `S${pad(episode.season)}E${pad(episode.number)}`;
}

function makePageForEpisodes(episodeList) {
  const rootElement = document.getElementById("root"); // I have improved the name rootElem
  rootElement.innerHTML = "";

  const heading = document.createElement("h1");
  heading.textContent = "TV Show Episodes";
  rootElement.appendChild(heading);

  // creating the dropdwon element
  const episodeSelect = document.createElement("select");
  episodeSelect.id = "episode-select";
  rootElement.appendChild(episodeSelect);
  // creating the option element
  const episodeOption = document.createElement("option");
  episodeOption.className = "episode-option";
  episodeOption.value = "all";
  episodeOption.textContent = "All Episodes";
  episodeSelect.appendChild(episodeOption);

  episodeList.forEach(function (episode) {
    const option = document.createElement("option");
    option.value = episode.name;
    option.textContent = `${episodeCode(episode)} - ${episode.name}`;
    episodeSelect.appendChild(option);
  });

  const count = document.createElement("p");
  count.textContent = `Displaying ${episodeList.length} episode(s)`;
  rootElement.appendChild(count);

  const list = document.createElement("section");
  list.className = "episodes";

  episodeList.forEach((episode) => {
    // this will create the option for all episodes
    const card = document.createElement("article");
    card.className = "episode-card";

    const title = document.createElement("h2");
    title.textContent = `${episode.name} — ${episodeCode(episode)}`;
    card.appendChild(title);

    if (episode.image && episode.image.medium) {
      // incase the episode.image is null or undefined
      const img = document.createElement("img");
      img.src = episode.image.medium;
      img.alt = episode.name;
      card.appendChild(img);
    }

    const summary = document.createElement("div");
    summary.className = "summary";
    // summary from the API already contains HTML tags like <p>
    summary.innerHTML = episode.summary || ""; // incase summary is null we append empty string
    card.appendChild(summary);

    const link = document.createElement("a");
    link.href = episode.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View on TVMaze";
    card.appendChild(link);

    list.appendChild(card);
  });

  // creating an eventlistner when a user selects an option

  episodeSelect.addEventListener("change", function () {
    const selectedFilm = episodeSelect.value;
    rootElement.innerHTML = ""; // first we clear the page
    if (selectedFilm === "all") {
    } else {
      const film = episodeList.find(function (episode) {
        return episode.title === selectedFilm;
      });
    }
  });

  rootElement.appendChild(list);

  const credit = document.createElement("footer");
  credit.innerHTML =
    'Data from <a href="https://www.tvmaze.com/" target="_blank" rel="noopener noreferrer">TVMaze.com</a>';
  rootElement.appendChild(credit);
}

window.onload = setup;
