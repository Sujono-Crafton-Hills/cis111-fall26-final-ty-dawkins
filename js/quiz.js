// quiz.js for the quiz file
const quizSection = document.getElementById("quiz-section");
const quizForm = document.getElementById("quiz-form");
const quizError = document.getElementById("quiz-error");
const quizResult = document.getElementById("quiz-result");

/* === 1. PICK A GAME ===
   These are the client's 6 rules. The order matters because Donkey Kong
   has to be checked before Zelda, or Zelda would always win. */
function pickGame(type, budget, players) {
  if (type === "adventure" && budget === "under20" && players === "single") {
    return "dk-country-2";
  }

  if (type === "adventure" && players === "single") {
    return "zelda-botw";
  }

  if (type === "horror" && players === "single") {
    return "re4-remake";
  }

  if (type === "horror" && players === "multi") {
    return "reanimal";
  }

  if (type === "rpg" && budget === "free") {
    return "genshin-impact";
  }

  if (type === "simulation") {
    return "stardew-valley";
  }

  // Nothing matched, so use the default game
  return "detroit-become-human";
}

// === 2. SHOW THE RESULT ===
quizForm.addEventListener("submit", function (event) {
  event.preventDefault();   // stops the page from reloading

  const type = document.getElementById("type").value;
  const budget = document.getElementById("budget").value;
  const players = document.getElementById("players").value;

  // All 3 questions have to be answered
  if (type === "" || budget === "" || players === "") {
    quizError.hidden = false;
    return;
  }

  quizError.hidden = true;

  const game = findGame(pickGame(type, budget, players));
  const image = document.getElementById("result-image");
  const link = document.getElementById("result-link");

  image.src = game.image;
  image.alt = game.alt;
  document.getElementById("result-title").textContent = game.title;
  document.getElementById("result-description").textContent = game.description;
  showTags(document.getElementById("result-tags"), game.tags);
  link.href = game.link;
  link.textContent = getLinkText(game);

  quizResult.hidden = false;
  quizResult.scrollIntoView({ behavior: "smooth", block: "center" });
});

// === 3. TAKE QUIZ AGAIN === 
document.getElementById("again-button").addEventListener("click", function () {
  quizForm.reset();
  quizResult.hidden = true;
  quizSection.scrollIntoView({ behavior: "smooth" });
});
