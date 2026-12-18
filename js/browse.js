// browse.js is for the browse html

const grid = document.getElementById("game-grid");
const gameCount = document.getElementById("game-count");
const filter = document.getElementById("filter");
const popup = document.getElementById("game-popup");

// === 1. SHOW THE GAME CARDS ===
function showGames(list) {
  grid.innerHTML = "";

  list.forEach(function (game) {
    const card = document.createElement("article");
    card.className = "game-card";
    card.innerHTML = `
      <img src="${game.image}" alt="${game.alt}">
      <div class="card-text">
        <h3>${game.title}</h3>
        <p>Genre: ${game.genre}</p>
        <ul class="tag-list"></ul>
        <button class="info-button" type="button" aria-label="More info about ${game.title}">More Info</button>
      </div>
    `;

    showTags(card.querySelector(".tag-list"), game.tags.slice(0, 3));

    card.querySelector(".info-button").addEventListener("click", function () {
      openPopup(game);
    });

    grid.appendChild(card);
  });

  gameCount.textContent = list.length === 1 ? "1 Game" : list.length + " Games";
}

// === 2. FILTER WITH THE DROPDOWN ===
function filterGames() {
  const choice = filter.value;

  const matches = games.filter(function (game) {
    if (choice === "all") {
      return true;
    }

    // Price choices look like "price-under20"
    if (choice.startsWith("price-")) {
      return "price-" + game.price === choice;
    }

    // Everything else is a tag
    return game.tags.includes(choice);
  });

  showGames(matches);
}

filter.addEventListener("change", filterGames);

// === 3. GAME DETAILS POP-UP ===
function openPopup(game) {
  const image = document.getElementById("popup-image");
  const link = document.getElementById("popup-link");

  image.src = game.image;
  image.alt = game.alt;
  document.getElementById("popup-title").textContent = game.title;
  document.getElementById("popup-description").textContent = game.description;
  showTags(document.getElementById("popup-tags"), game.tags);
  link.href = game.link;
  link.textContent = getLinkText(game);

  popup.showModal();
  popup.scrollTop = 0;
}

document.getElementById("popup-close").addEventListener("click", function () {
  popup.close();
});

// Clicking the dark area outside the pop-up will close the pop up
popup.addEventListener("click", function (event) {
  if (event.target === popup) {
    popup.close();
  }
});

// === 4. RANDOM GAME BUTTON ===
document.getElementById("random-button").addEventListener("click", function () {
  openPopup(getRandomGame());
});

/* ===== 5. SHOW ALL GAMES WHEN THE PAGE LOADS ===== */
filterGames();
