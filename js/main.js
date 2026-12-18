// main.js is shared across all html files
// === 1. HAMBURGER MENU === 
const menuButton = document.getElementById("menu-button");
const siteNav = document.getElementById("site-nav");

menuButton.addEventListener("click", function () {
  // toggle() adds the class if it is missing and removes it if it is there.
  // It gives back true when the menu is now open.
  const isOpen = siteNav.classList.toggle("open");
  // Close/open menu
  menuButton.textContent = isOpen ? "✕" : "☰";
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

/* === 2. THE LIST OF GAMES ===
   To add a game, copy one { } block and change the info.
   Price must be "free", "under20", "20to40" or "over40".
   The first 3 tags are the ones that show on the Browse cards. */
const games = [
  {
    id: "animal-crossing",
    title: "Animal Crossing: New Horizons",
    genre: "Simulation",
    price: "over40",
    image: "images/animal-crossing.jpg",
    alt: "Animal Crossing: New Horizons game cover art",
    tags: ["Simulation", "Cozy", "Creative", "SinglePlayer", "Multiplayer", "Nintendo", "Relaxing"],
    link: "https://animalcrossing.nintendo.com/new-horizons/buy/",
    description: "Animal Crossing: New Horizons is a social simulation game developed and published by Nintendo. Players move to a deserted island where they can build their own home, decorate their surroundings, collect resources, catch fish and insects, and interact with animal villagers. The game follows a relaxed, real-time gameplay system that changes with the seasons and time of day."
  },
  {
    id: "detroit-become-human",
    title: "Detroit: Become Human",
    genre: "Adventure",
    price: "20to40",
    image: "images/detroit-become-human.jpg",
    alt: "Detroit: Become Human game cover art",
    tags: ["Adventure", "StoryRich", "SciFi", "ChoicesMatter", "SinglePlayer", "MultipleEndings"],
    link: "https://store.steampowered.com/app/1222140/Detroit_Become_Human/",
    description: "Detroit: Become Human is an interactive adventure game developed by Quantic Dream. Set in a futuristic version of Detroit, the story follows three androids as they navigate a society where artificial intelligence and humans struggle to coexist. Players make decisions throughout the game that affect the characters, relationships, and multiple possible endings."
  },
  {
    id: "dk-country-2",
    title: "Donkey Kong Country 2",
    genre: "Platformer",
    price: "under20",
    image: "images/dk-country-2.jpg",
    alt: "Donkey Kong Country 2: Diddy's Kong Quest game cover art",
    tags: ["Platformer", "Adventure", "Retro", "Challenging", "SinglePlayer", "Nintendo", "CoOp"],
    link: "https://www.nintendo.com/us/store/products/super-nintendo-entertainment-system-nintendo-classics-switch/",
    description: "Donkey Kong Country 2 is a 2D platforming game developed by Rare and published by Nintendo. Players control Diddy Kong and Dixie Kong as they travel across Crocodile Isle to rescue Donkey Kong from Captain K. Rool. The game features challenging platforming levels, hidden collectibles, minecart rides, and various animal companions."
  },
  {
    id: "genshin-impact",
    title: "Genshin Impact",
    genre: "RPG",
    price: "free",
    image: "images/genshin-impact.jpg",
    alt: "Genshin Impact game cover art",
    tags: ["RPG", "OpenWorld", "FreeToPlay", "Anime", "Adventure", "Exploration", "Gacha", "Multiplayer"],
    link: "https://genshin.hoyoverse.com/en/home",
    description: "Genshin Impact is a free-to-play action role-playing game developed and published by miHoYo Co., Ltd. The game features a fantasy open-world environment and action based combat system using elemental magic, character switching, and a gacha monetization system for players to obtain new characters, weapons, and other resources. The game can only be played with an internet connection and features a limited multiplayer mode allowing up to four players in a world."
  },
  {
    id: "re4-remake",
    title: "Resident Evil 4",
    genre: "Horror",
    price: "20to40",
    image: "images/re4-remake.jpg",
    alt: "Resident Evil 4 remake game cover art",
    tags: ["Horror", "Survival", "Action", "SinglePlayer", "Zombies", "StoryRich", "Challenging"],
    link: "https://store.steampowered.com/app/2050650/Resident_Evil_4/",
    description: "Resident Evil 4 is a survival horror and action game developed and published by Capcom. This remake follows Leon S. Kennedy, a government agent sent to rescue the president's kidnapped daughter from a mysterious rural European village. Players must fight infected enemies, solve puzzles, manage limited supplies, and survive increasingly dangerous encounters."
  },
  {
    id: "reanimal",
    title: "REANIMAL",
    genre: "Horror",
    price: "20to40",
    image: "images/reanimal.jpg",
    alt: "REANIMAL game cover art",
    tags: ["Horror", "Adventure", "CoOp", "Multiplayer", "Puzzle", "Atmospheric", "Survival"],
    link: "https://store.steampowered.com/app/2129530/REANIMAL/",
    description: "REANIMAL is a horror adventure game developed by Tarsier Studios. The story follows a brother and sister as they explore a disturbing island in search of their missing friends. Players must solve puzzles, explore unsettling environments, and work together to survive the terrifying creatures they encounter. The game supports both single-player and cooperative gameplay."
  },
  {
    id: "silent-hill-2",
    title: "Silent Hill 2",
    genre: "Horror",
    price: "over40",
    image: "images/silent-hill-2.jpg",
    alt: "Silent Hill 2 remake game cover art",
    tags: ["Horror", "PsychologicalHorror", "Survival", "SinglePlayer", "StoryRich", "Mystery", "Dark"],
    link: "https://store.steampowered.com/app/2124490/SILENT_HILL_2/",
    description: "Silent Hill 2 is a psychological survival horror game developed by Bloober Team and published by Konami. Players follow James Sunderland, who travels to the mysterious town of Silent Hill after receiving a letter from his deceased wife. As he explores the town, he encounters disturbing creatures, solves puzzles, and uncovers unsettling truths about his past."
  },
  {
    id: "sonic-2",
    title: "Sonic the Hedgehog 2",
    genre: "Platformer",
    price: "under20",
    image: "images/sonic-2.jpg",
    alt: "Sonic the Hedgehog 2 game cover art",
    tags: ["Platformer", "Action", "Retro", "Adventure", "SinglePlayer", "CoOp", "Challenging"],
    link: "https://www.nintendo.com/us/store/products/sega-ages-sonic-the-hedgehog-2-switch/",
    description: "Sonic the Hedgehog 2 is a classic platforming game developed and published by Sega. Players control Sonic as he races through colorful levels, collecting rings, defeating enemies, and stopping Dr. Eggman's plans. The game introduces Tails, Sonic's flying fox companion, who can assist players throughout their adventure."
  },
  {
    id: "stardew-valley",
    title: "Stardew Valley",
    genre: "Simulation",
    price: "under20",
    image: "images/stardew-valley.jpg",
    alt: "Stardew Valley game cover art",
    tags: ["Simulation", "RPG", "Cozy", "Under20", "Farming", "Creative", "SinglePlayer", "Multiplayer", "Relaxing"],
    link: "https://store.steampowered.com/app/413150/Stardew_Valley/",
    description: "Stardew Valley is a farming and life simulation role-playing game developed by ConcernedApe. Players inherit an old farm and work to restore it while building relationships with the townspeople. The game allows players to grow crops, raise animals, explore mines, fish, craft items, and customize their farm at their own pace."
  },
  {
    id: "telltale-twd",
    title: "The Walking Dead",
    genre: "Adventure",
    price: "over40",
    image: "images/telltale-twd.jpg",
    alt: "The Walking Dead: The Telltale Series game cover art",
    tags: ["Adventure", "Horror", "StoryRich", "ChoicesMatter", "Zombies", "SinglePlayer", "MultipleEndings"],
    link: "https://store.steampowered.com/app/1449690/The_Walking_Dead_The_Telltale_Definitive_Series/",
    description: "The Walking Dead is an episodic adventure game developed by Telltale Games. Set in a world overrun by zombies, the story follows survivors as they struggle to stay alive and make difficult decisions. Players influence the story through dialogue choices and actions that affect character relationships and future events. The Definitive Series includes all four seasons and additional episodes."
  },
  {
    id: "the-last-of-us",
    title: "The Last of Us",
    genre: "Action",
    price: "over40",
    image: "images/the-last-of-us.jpg",
    alt: "The Last of Us Part I game cover art",
    tags: ["Action", "Adventure", "Survival", "Horror", "StoryRich", "SinglePlayer", "PostApocalyptic"],
    link: "https://store.steampowered.com/app/1888930/The_Last_of_Us_Part_I/",
    description: "The Last of Us is a post-apocalyptic action-adventure game developed by Naughty Dog. The story follows Joel, a survivor in a world devastated by a fungal infection, who is tasked with escorting a teenage girl named Ellie across the country. Players explore abandoned environments, fight infected creatures and hostile survivors, and experience an emotional story about survival and human relationships."
  },
  {
    id: "zelda-botw",
    title: "The Legend of Zelda: Breath of the Wild",
    genre: "Adventure",
    price: "over40",
    image: "images/zelda-botw.jpg",
    alt: "The Legend of Zelda: Breath of the Wild game cover art",
    tags: ["Adventure", "OpenWorld", "Exploration", "Action", "Fantasy", "SinglePlayer", "Puzzle", "Nintendo"],
    link: "https://zelda.nintendo.com/buy-now/",
    description: "The Legend of Zelda: Breath of the Wild is an open-world action-adventure game developed and published by Nintendo. Players control Link as he awakens after a long sleep and explores the vast kingdom of Hyrule. The game features exploration, puzzle-solving, combat, and survival mechanics, allowing players to discover the world and complete objectives in almost any order."
  }
];

// === 3. HELPER FUNCTIONS ===

// Picks one random game from the list
function getRandomGame() {
  const randomNumber = Math.floor(Math.random() * games.length);
  return games[randomNumber];
}

// Finds one game by its id, like "stardew-valley"
function findGame(id) {
  return games.find(function (game) {
    return game.id === id;
  });
}

// Fills a <ul> with tags
function showTags(list, tags) {
  list.innerHTML = "";

  tags.forEach(function (tag) {
    const item = document.createElement("li");
    item.textContent = "#" + tag;
    list.appendChild(item);
  });
}

// Free games say "Download Free", everything else says "Buy Here"
function getLinkText(game) {
  return game.price === "free" ? "Download Free" : "Buy Here";
}
