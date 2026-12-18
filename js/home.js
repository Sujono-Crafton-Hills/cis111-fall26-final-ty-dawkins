// home.js: used for home page surprise button

const surpriseButton = document.getElementById("surprise-button");
const surpriseResult = document.getElementById("surprise-result");
const surpriseImage = document.getElementById("surprise-image");

surpriseButton.addEventListener("click", function () {
  const game = getRandomGame();   // from main.js

  // Fill in the card with the game's info
  surpriseImage.src = game.image;
  surpriseImage.alt = game.alt;
  document.getElementById("surprise-title").textContent = game.title;
  showTags(document.getElementById("surprise-tags"), game.tags.slice(0, 3));

  // The button goes to the game's store page
  const surpriseLink = document.getElementById("surprise-link");
  surpriseLink.href = game.link;
  surpriseLink.textContent = getLinkText(game);
  // Show the card and move down to it
  surpriseResult.hidden = false;
  surpriseResult.scrollIntoView({ behavior: "smooth", block: "center" });
});
