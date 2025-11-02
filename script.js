// --- Button sound effect ---
const buttonSound = new Audio("buttton.wav");

// Add sound to all button clicks
document.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON" || e.target.closest("button")) {
    buttonSound.currentTime = 0;
    buttonSound.play().catch(() => {});
  }
});

// --- Original code (kept intact) ---
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const dashboard = document.getElementById("dashboard");
const authContainer = document.getElementById("authContainer");
const homePage = document.getElementById("homePage");
const getStartedBtn = document.getElementById("getStartedBtn");
const displayUser = document.getElementById("displayUser");

const hamburger = document.getElementById("hamburger");
const sideMenu = document.getElementById("sideMenu");
const closeMenu = document.getElementById("closeMenu");
const navAvatar = document.getElementById("navAvatar");

hamburger.addEventListener("click", () => sideMenu.classList.add("active"));
closeMenu.addEventListener("click", () => sideMenu.classList.remove("active"));

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!sideMenu.contains(e.target) && !hamburger.contains(e.target) && sideMenu.classList.contains("active")) {
    sideMenu.classList.remove("active");
  }
});

document.getElementById("toSignup").addEventListener("click", e => {
  e.preventDefault();
  loginForm.classList.add("hidden");
  signupForm.classList.remove("hidden");
});

document.getElementById("toLogin").addEventListener("click", e => {
  e.preventDefault();
  signupForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
});

signupForm.addEventListener("submit", e => {
  e.preventDefault();
  const u = document.getElementById("newUser").value;
  const p = document.getElementById("newPass").value;
  if (u && p) {
    localStorage.setItem("username", u);
    localStorage.setItem("password", p);
    alert("Account created! Please log in.");
    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
  } else alert("Please fill all fields!");
});

loginForm.addEventListener("submit", e => {
  e.preventDefault();
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;
  if (u === localStorage.getItem("username") && p === localStorage.getItem("password")) {
    authContainer.classList.add("hidden");
    dashboard.classList.remove("hidden");
    displayUser.textContent = u;
  } else alert("Invalid credentials.");
});

getStartedBtn.addEventListener("click", () => {
  dashboard.classList.add("hidden");
  homePage.classList.remove("hidden");
  const savedAvatar = localStorage.getItem("avatar");
  if (savedAvatar) navAvatar.src = savedAvatar;
});

function logout() {
  homePage.classList.add("hidden");
  profilePage.classList.add("hidden");
  settingsPage.classList.add("hidden");
  gamesPage.classList.add("hidden");
  feedbackPage.classList.add("hidden");
  sideMenu.classList.remove("active");
  authContainer.classList.remove("hidden");
  loginForm.classList.remove("hidden");
  signupForm.classList.add("hidden");
}
document.getElementById("logoutSide").addEventListener("click", logout);

const accountSide = document.getElementById("accountSide");
const profilePage = document.getElementById("profilePage");
const profileUsername = document.getElementById("profileUsername");
const profileHomeBtn = document.getElementById("profileHomeBtn");
const homeSideBtn = document.getElementById("homeSideBtn");
const profilePic = document.getElementById("profilePic");
const avatarInput = document.getElementById("avatarInput");

accountSide.addEventListener("click", () => {
  sideMenu.classList.remove("active");
  homePage.classList.add("hidden");
  profilePage.classList.remove("hidden");
  profileUsername.textContent = localStorage.getItem("username") || "Unknown";

  const savedAvatar = localStorage.getItem("avatar");
  if (savedAvatar) {
    profilePic.src = savedAvatar;
    navAvatar.src = savedAvatar;
  }
});

profileHomeBtn.addEventListener("click", () => {
  profilePage.classList.add("hidden");
  homePage.classList.remove("hidden");
  const savedAvatar = localStorage.getItem("avatar");
  if (savedAvatar) navAvatar.src = savedAvatar;
});

homeSideBtn.addEventListener("click", () => {
  profilePage.classList.add("hidden");
  settingsPage.classList.add("hidden");
  gamesPage.classList.add("hidden");
  feedbackPage.classList.add("hidden");
  homePage.classList.remove("hidden");
  sideMenu.classList.remove("active");
});

avatarInput.addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    profilePic.src = reader.result;
    navAvatar.src = reader.result;
    localStorage.setItem("avatar", reader.result);
  };
  reader.readAsDataURL(file);
});

window.addEventListener("load", () => {
  const savedAvatar = localStorage.getItem("avatar");
  if (savedAvatar) navAvatar.src = savedAvatar;
});

// --- SETTINGS PAGE ---
const settingsSide = document.getElementById("settingsSide");
const settingsPage = document.getElementById("settingsPage");
const settingsHomeBtn = document.getElementById("settingsHomeBtn");
const bgMusic = document.getElementById("bgMusic");
const themeToggle = document.getElementById("themeToggle");
const accentPicker = document.getElementById("accentPicker");

settingsSide.addEventListener("click", () => {
  homePage.classList.add("hidden");
  settingsPage.classList.remove("hidden");
  sideMenu.classList.remove("active");
});

settingsHomeBtn.addEventListener("click", () => {
  settingsPage.classList.add("hidden");
  homePage.classList.remove("hidden");
});

document.getElementById("musicToggle").addEventListener("click", () => {
  if (bgMusic.paused) bgMusic.play();
  else bgMusic.pause();
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  localStorage.setItem("theme", document.body.classList.contains("light-mode") ? "light" : "dark");
});

if (localStorage.getItem("theme") === "light") document.body.classList.add("light-mode");

accentPicker.addEventListener("input", e => {
  document.documentElement.style.setProperty("--accent", e.target.value);
  localStorage.setItem("accent", e.target.value);
});

if (localStorage.getItem("accent")) {
  document.documentElement.style.setProperty("--accent", localStorage.getItem("accent"));
  accentPicker.value = localStorage.getItem("accent");
}

document.getElementById("resetSettings").addEventListener("click", () => {
  localStorage.removeItem("accent");
  localStorage.removeItem("theme");
  document.body.classList.remove("light-mode");
  document.documentElement.style.setProperty("--accent", "#00b4d8");
  bgMusic.pause();
  alert("Settings reset to default!");
});

// --- GAMES PAGE ---
const gamesSide = document.getElementById("gamesSide");
const gamesPage = document.getElementById("gamesPage");
const gamesHomeBtn = document.getElementById("gamesHomeBtn");

gamesSide.addEventListener("click", () => {
  homePage.classList.add("hidden");
  gamesPage.classList.remove("hidden");
  sideMenu.classList.remove("active");
});

gamesHomeBtn.addEventListener("click", () => {
  gamesPage.classList.add("hidden");
  homePage.classList.remove("hidden");
  hideAllGames();
});

// Game cards
document.querySelectorAll(".game-card").forEach(card => {
  card.addEventListener("click", () => {
    const game = card.dataset.game;
    hideAllGames();
    document.getElementById(`${game}Game`).classList.remove("hidden");
  });
});

// Game back buttons
document.querySelectorAll(".game-back-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    hideAllGames();
  });
});

function hideAllGames() {
  document.querySelectorAll(".game-container").forEach(game => {
    game.classList.add("hidden");
  });
}

// --- SNAKE GAME ---
let snakeGame = null;
const snakeCanvas = document.getElementById("snakeCanvas");
if (snakeCanvas) {
  const ctx = snakeCanvas.getContext("2d");
  let snake = [{ x: 200, y: 200 }];
  let direction = { x: 0, y: 0 };
  let food = { x: 300, y: 300 };
  let score = 0;

  function drawSnake() {
    ctx.fillStyle = "#ffd60a";
    snake.forEach(segment => {
      ctx.fillRect(segment.x, segment.y, 20, 20);
      ctx.strokeStyle = "#0066ff";
      ctx.lineWidth = 2;
      ctx.strokeRect(segment.x, segment.y, 20, 20);
    });
  }

  function drawFood() {
    ctx.fillStyle = "#ff0000";
    ctx.fillRect(food.x, food.y, 20, 20);
  }

  function moveSnake() {
    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
    
    if (head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400) {
      resetSnake();
      return;
    }

    if (head.x === food.x && head.y === food.y) {
      score++;
      document.getElementById("snakeScore").textContent = score;
      food = { x: Math.floor(Math.random() * 20) * 20, y: Math.floor(Math.random() * 20) * 20 };
    } else {
      snake.pop();
    }

    snake.unshift(head);
  }

  function resetSnake() {
    snake = [{ x: 200, y: 200 }];
    direction = { x: 0, y: 0 };
    score = 0;
    document.getElementById("snakeScore").textContent = score;
    food = { x: Math.floor(Math.random() * 20) * 20, y: Math.floor(Math.random() * 20) * 20 };
  }

  function gameLoop() {
    ctx.clearRect(0, 0, 400, 400);
    moveSnake();
    drawFood();
    drawSnake();
  }

  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("snakeGame").classList.contains("hidden")) {
      if (e.key === "ArrowUp" && direction.y === 0) direction = { x: 0, y: -20 };
      if (e.key === "ArrowDown" && direction.y === 0) direction = { x: 0, y: 20 };
      if (e.key === "ArrowLeft" && direction.x === 0) direction = { x: -20, y: 0 };
      if (e.key === "ArrowRight" && direction.x === 0) direction = { x: 20, y: 0 };
    }
  });

  const snakeGameInterval = setInterval(() => {
    if (!document.getElementById("snakeGame").classList.contains("hidden")) {
      gameLoop();
    }
  }, 150);
}

// --- TIC TAC TOE ---
let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
const ticBoard = document.getElementById("ticBoard");
const ticStatus = document.getElementById("ticStatus");

function createTicBoard() {
  if (!ticBoard) return;
  ticBoard.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.className = "tic-cell";
    cell.dataset.index = i;
    cell.addEventListener("click", () => makeMove(i));
    ticBoard.appendChild(cell);
  }
}

function makeMove(index) {
  if (board[index] || checkWinner()) return;
  board[index] = currentPlayer;
  const cell = ticBoard.children[index];
  cell.textContent = currentPlayer;
  cell.style.pointerEvents = "none";
  
  if (checkWinner()) {
    ticStatus.textContent = `Player ${currentPlayer} wins!`;
    return;
  }
  
  if (board.every(cell => cell !== "")) {
    ticStatus.textContent = "It's a draw!";
    return;
  }
  
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  ticStatus.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return true;
    }
  }
  return false;
}

document.getElementById("ticReset")?.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  ticStatus.textContent = "Player X's turn";
  createTicBoard();
});

createTicBoard();

// --- MEMORY GAME ---
const memoryGrid = document.getElementById("memoryGrid");
let memoryCards = [];
let flippedCards = [];
let moves = 0;
let pairsFound = 0;
const symbols = ["🎮", "🎯", "🎨", "🎸", "🎭", "🎪", "🎬", "🎤"];

function createMemoryGame() {
  if (!memoryGrid) return;
  memoryGrid.innerHTML = "";
  moves = 0;
  pairsFound = 0;
  document.getElementById("memoryMoves").textContent = moves;
  document.getElementById("memoryPairs").textContent = pairsFound;
  
  const shuffled = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
  shuffled.forEach((symbol, index) => {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.dataset.symbol = symbol;
    card.dataset.index = index;
    card.addEventListener("click", () => flipCard(card));
    memoryGrid.appendChild(card);
  });
}

function flipCard(card) {
  if (card.classList.contains("flipped") || card.classList.contains("matched") || flippedCards.length >= 2) return;
  
  card.classList.add("flipped");
  card.textContent = card.dataset.symbol;
  flippedCards.push(card);
  
  if (flippedCards.length === 2) {
    moves++;
    document.getElementById("memoryMoves").textContent = moves;
    setTimeout(() => {
      if (flippedCards[0].dataset.symbol === flippedCards[1].dataset.symbol) {
        flippedCards.forEach(c => {
          c.classList.add("matched");
          c.style.pointerEvents = "none";
        });
        pairsFound++;
        document.getElementById("memoryPairs").textContent = pairsFound;
        if (pairsFound === symbols.length) {
          alert(`Congratulations! You won in ${moves} moves!`);
          createMemoryGame();
        }
      } else {
        flippedCards.forEach(c => {
          c.classList.remove("flipped");
          c.textContent = "";
        });
      }
      flippedCards = [];
    }, 1000);
  }
}

if (memoryGrid) createMemoryGame();

// --- QUIZ GAME ---
const quizQuestions = [
  { q: "What does HTML stand for?", options: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink Text Mark Language"], correct: 0 },
  { q: "Which programming language is known for web development?", options: ["JavaScript", "Python", "Java", "C++"], correct: 0 },
  { q: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], correct: 1 },
  { q: "What is the latest version of JavaScript?", options: ["ES5", "ES6", "ES2023", "ES2024"], correct: 2 }
];

let currentQuestion = 0;
let quizScore = 0;

function loadQuiz() {
  if (currentQuestion >= quizQuestions.length) {
    document.getElementById("quizContainer").innerHTML = `
      <div class="quiz-question">
        <h3>Quiz Complete!</h3>
        <p>Your Score: ${quizScore}/${quizQuestions.length}</p>
        <button onclick="resetQuiz()">Play Again</button>
      </div>
    `;
    return;
  }
  
  const question = quizQuestions[currentQuestion];
  document.getElementById("quizTotal").textContent = quizQuestions.length;
  document.getElementById("quizScore").textContent = quizScore;
  
  let html = `<div class="quiz-question">${question.q}</div><div class="quiz-options">`;
  question.options.forEach((option, index) => {
    html += `<div class="quiz-option" onclick="selectAnswer(${index})">${option}</div>`;
  });
  html += `</div>`;
  document.getElementById("quizContainer").innerHTML = html;
}

function selectAnswer(selected) {
  const question = quizQuestions[currentQuestion];
  const options = document.querySelectorAll(".quiz-option");
  
  options.forEach((opt, index) => {
    opt.style.pointerEvents = "none";
    if (index === question.correct) {
      opt.classList.add("correct");
    } else if (index === selected && index !== question.correct) {
      opt.classList.add("wrong");
    }
  });
  
  if (selected === question.correct) {
    quizScore++;
    document.getElementById("quizScore").textContent = quizScore;
  }
  
  setTimeout(() => {
    currentQuestion++;
    loadQuiz();
  }, 1500);
}

function resetQuiz() {
  currentQuestion = 0;
  quizScore = 0;
  loadQuiz();
}

const quizContainer = document.getElementById("quizContainer");
if (quizContainer && quizContainer.innerHTML === "") loadQuiz();

// --- FEEDBACK PAGE ---
const feedbackSide = document.getElementById("feedbackSide");
const feedbackPage = document.getElementById("feedbackPage");
const feedbackHomeBtn = document.getElementById("feedbackHomeBtn");
const feedbackForm = document.getElementById("feedbackForm");

feedbackSide.addEventListener("click", () => {
  homePage.classList.add("hidden");
  feedbackPage.classList.remove("hidden");
  sideMenu.classList.remove("active");
});

feedbackHomeBtn.addEventListener("click", () => {
  feedbackPage.classList.add("hidden");
  homePage.classList.remove("hidden");
});

feedbackForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("feedbackName").value;
  const email = document.getElementById("feedbackEmail").value;
  const message = document.getElementById("feedbackMessage").value;
  
  // Save feedback to localStorage
  const feedbacks = JSON.parse(localStorage.getItem("feedbacks") || "[]");
  feedbacks.push({ name, email, message, date: new Date().toISOString() });
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
  
  // Show success message
  feedbackForm.classList.add("hidden");
  document.getElementById("feedbackSuccess").classList.remove("hidden");
  
  // Reset form after 3 seconds
  setTimeout(() => {
    feedbackForm.reset();
    feedbackForm.classList.remove("hidden");
    document.getElementById("feedbackSuccess").classList.add("hidden");
    feedbackPage.classList.add("hidden");
    homePage.classList.remove("hidden");
  }, 3000);
});

// Make resetQuiz available globally
window.resetQuiz = resetQuiz;

// --- AI ASSISTANT: AVAJ ---
const aiAssistant = document.getElementById("aiAssistant");
const aiChatContainer = document.getElementById("aiChatContainer");
const aiInput = document.getElementById("aiInput");
const aiSendBtn = document.getElementById("aiSendBtn");
const aiCloseBtn = document.querySelector(".ai-close-btn");

// Store user's name
let userName = localStorage.getItem("avaj_userName") || null;

// Get random jokes
const avajJokes = [
  "Why did the math book look so sad? Because it had too many problems! 😂",
  "Why don't scientists trust atoms? Because they make up everything! ⚛️",
  "What do you call a fake noodle? An impasta! 🍝",
  "Why did the scarecrow win an award? He was outstanding in his field! 🌾",
  "Why don't eggs tell jokes? They'd crack each other up! 🥚",
  "What's a computer's favorite snack? Microchips! 💻",
  "Why did the coffee file a police report? It got mugged! ☕",
  "Why don't programmers like nature? It has too many bugs! 🐛",
  "What's a penguin's favorite relative? Aunt Arctica! 🐧",
  "Why did the student eat his homework? The teacher said it was a piece of cake! 🍰",
  "What do you call a bear with no teeth? A gummy bear! 🐻",
  "Why did the tomato turn red? Because it saw the salad dressing! 🍅",
  "What do you call a sleeping bull? A bulldozer! 🐂",
  "Why was the math book sad? It had too many problems! 📚",
  "What's a frog's favorite snack? A croak-er! 🐸"
];

function getRandomJoke() {
  return avajJokes[Math.floor(Math.random() * avajJokes.length)];
}

// Open AI Assistant
document.querySelectorAll('[data-feature="ai"]').forEach(element => {
  element.addEventListener("click", () => {
    aiAssistant.classList.remove("hidden");
    aiInput.focus();
  });
});

// Close AI Assistant
aiCloseBtn?.addEventListener("click", () => {
  aiAssistant.classList.add("hidden");
});

// Optimized Typo Recognition - Use Map for O(1) lookup
const typoMap = new Map([
  // Common word typos
  ["teh", "the"], ["adn", "and"], ["taht", "that"], ["thier", "their"], ["recieve", "receive"],
  ["seperate", "separate"], ["definately", "definitely"], ["occured", "occurred"],
  ["publically", "publicly"], ["accomodate", "accommodate"], ["independant", "independent"],
  ["beleive", "believe"], ["seige", "siege"], ["achive", "achieve"], ["begining", "beginning"],
  ["enviornment", "environment"], ["goverment", "government"], ["occassion", "occasion"],
  // Name variations - optimized
  ["jared", "jareed"], ["jaredd", "jareed"], ["jerick", "jeric"], ["jerik", "jeric"],
  ["jon", "john"], ["jhon", "john"], ["jahn", "john"],
  ["cedric", "cedrick"], ["cedrik", "cedrick"], ["sedrick", "cedrick"],
  ["galanzo", "galanza"], ["juneo", "junio"],
  ["froyland", "froiland"], ["froilend", "froiland"],
  ["lawrence", "laurence"], ["lorance", "laurence"],
  ["romuldez", "romulaldez"], ["romualdez", "romulaldez"],
  ["doncillio", "doncillo"], ["donsillo", "doncillo"],
  ["gonzalez", "gonzales"], ["gonzalas", "gonzales"],
  ["mungkal", "mungcal"], ["mungal", "mungcal"],
  // Question typos
  ["waht", "what"], ["whta", "what"], ["wat", "what"], ["wut", "what"],
  ["whos", "who is"], ["who s", "who is"], ["whois", "who is"],
  ["were", "where"], ["wher", "where"], ["whre", "where"], ["wherre", "where"],
  ["howw", "how"], ["ho", "how"], ["hwo", "how"],
  ["dont", "don't"], ["cant", "can't"], ["wont", "won't"], ["isnt", "isn't"],
  ["didnt", "didn't"], ["hasnt", "hasn't"], ["havent", "haven't"]
]);

function fixTypos(text) {
  if (!text || text.length === 0) return text.toLowerCase();
  
  let fixed = text.toLowerCase();
  const words = fixed.split(/\s+/);
  
  // Process words in one pass - much faster
  return words.map(word => {
    const cleanWord = word.replace(/[.,!?;:]/g, '');
    const replacement = typoMap.get(cleanWord);
    if (replacement) {
      const punctuation = word.replace(/[^.,!?;:]/g, '');
      return replacement + punctuation;
    }
    return word;
  }).join(' ');
}

// JPMAP Knowledge Base - Avaj knows EVERYTHING
const jpmapKnowledge = {
  creator: {
    name: "Jareed G. Java",
    education: "BSBA HRM 1-2 (Bachelor of Science in Business Administration - Human Resource Management, 1st Year 2nd Semester)",
    passion: "Passionate about technology, web development, and creating innovative digital experiences",
    inspiration: "Created JPMAP because he was bored and wanted to build something amazing! This project showcases his creativity, coding skills, and dedication to making cool stuff.",
    about: "Jareed is a creative developer who built this entire JPMAP Portal from scratch. He's passionate about coding, loves experimenting with new technologies, and created this platform as a fun project that turned into something awesome!"
  },
  friends: {
    jeric: {
      name: "Jeric N. Doncillo",
      role: "Kowalski",
      description: "Jeric is like Kowalski from Penguins of Madagascar - the analytical and intelligent one! He's the smart strategist of the group, always thinking things through and coming up with plans. He's the go-to person for problem-solving and logical thinking.",
      traits: "Analytical, intelligent, strategic, problem-solver, logical thinker"
    },
    john: {
      name: "John Gonzales",
      alias: "Froiland",
      role: "Skipper",
      description: "John (Froiland) is like Skipper from Penguins of Madagascar - the boss and leader! He's the natural leader of the group, taking charge and making decisions. He's confident, bold, and always ready to lead the team to success!",
      traits: "Leader, boss, confident, bold, decisive, takes charge"
    },
    galanza: {
      name: "Galanza Junio",
      alias: "Laurence",
      role: "Private",
      description: "Galanza (Laurence) is like Private from Penguins of Madagascar - the young, innocent, and sweet one! He's the heart of the group, always optimistic and bringing positivity. He may seem naive but has good intentions and cares deeply about others.",
      traits: "Young, innocent, optimistic, sweet, caring, positive"
    },
    cedrick: {
      name: "Cedrick D. Mungcal",
      alias: "Romulaldez",
      role: "Rico",
      description: "Cedrick (Romulaldez) is like Rico from Penguins of Madagascar - the explosive and funny one! He's the wildcard of the group, bringing energy, humor, and excitement. He's unpredictable but always entertaining and adds fun to everything!",
      traits: "Funny, explosive, energetic, wildcard, entertaining, unpredictable"
    }
  },
  organization: {
    name: "JPMAP",
    description: "JPMAP is a futuristic technology organization focused on creating innovative digital solutions and interactive platforms. The organization specializes in web development, user interfaces, and cutting-edge technology integration. Created by Jareed G. Java as a passion project.",
    purpose: "To provide users with a comprehensive, interactive digital experience through advanced web technologies, games, AI assistance, and resource management systems."
  },
  website: {
    structure: "The JPMAP Portal consists of: Login/Signup system, Dashboard, Home Page with 5 main feature cards, Profile Page, Settings Page, Games Center with 4 games, Feedback System, and AI Assistant (Avaj).",
    pages: [
      "Login/Signup - User authentication system",
      "Dashboard - Welcome screen after login",
      "Home Page - Main interface with Mission Panel, Resource Hub, Activity Feed, Log System, and AI Assistant",
      "Profile Page - User profile management with avatar upload",
      "Settings Page - Theme toggle, background music, accent color customization",
      "Games Page - Snake Game, Tic Tac Toe, Memory Game, Quick Quiz",
      "Feedback Page - Send feedback form with email pre-filled to jareedjava223@gmail.com"
    ],
    features: [
      "User Authentication - Secure login/signup with localStorage",
      "Profile Management - Avatar upload and profile customization",
      "Settings - Theme mode (light/dark), background music, accent colors",
      "Games - 4 fully playable games (Snake, Tic Tac Toe, Memory, Quiz)",
      "Feedback System - Submit feedback with name, email, and message",
      "Search Functionality - Real-time search filtering of cards",
      "Responsive Design - Works perfectly on desktop, tablet, and mobile",
      "AI Assistant - Avaj can answer questions about everything",
      "Custom Scrollbars - Beautiful gradient scrollbars",
      "Button Sound Effects - Audio feedback on button clicks"
    ],
    navigation: "Use the hamburger menu (☰) to access: Account, Home, Settings, Games, Feedback, and Logout. The search bar filters content. All cards are clickable."
  },
  games: {
    snake: "Snake Game - Classic snake game where you control the snake with arrow keys. Collect food to grow and increase your score. Avoid hitting walls or yourself!",
    tictactoe: "Tic Tac Toe - Two-player game where X and O take turns. Try to get three in a row horizontally, vertically, or diagonally to win!",
    memory: "Memory Game - Match pairs of cards by remembering their positions. Flip two cards at a time to find matching pairs. Lower moves = better score!",
    quiz: "Quick Quiz - Test your knowledge with multiple-choice questions about web development and technology. Get instant feedback on correct/incorrect answers."
  },
  technical: {
    design: "The website uses a futuristic dark theme with gradient backgrounds (black, blue, yellow). Colors: Primary blue (#0066ff), Yellow accent (#ffd60a), Cyan (#00b4d8). Orbitron font family for that tech feel.",
    responsiveness: "Fully responsive with breakpoints: Desktop (1200px+), Tablet (769px-1024px), Mobile (≤768px), Small Mobile (≤480px). Uses flexbox, grid, and media queries.",
    storage: "Uses localStorage for: username, password, avatar images, theme preferences, accent colors, and feedback submissions."
  }
};

// General Knowledge Functions - High School Level
function getGeneralKnowledgeResponse(message) {
  // MATH
  if (message.match(/\d+\s*[\+\-\*\/]\s*\d+/) || message.includes("calculate") || message.includes("math")) {
    try {
      const calculation = message.match(/(\d+)\s*([\+\-\*\/])\s*(\d+)/);
      if (calculation) {
        const a = parseInt(calculation[1]);
        const op = calculation[2];
        const b = parseInt(calculation[3]);
        let result;
        if (op === '+') result = a + b;
        else if (op === '-') result = a - b;
        else if (op === '*') result = a * b;
        else if (op === '/') result = b !== 0 ? a / b : "Error: Division by zero";
        return `The answer is: ${a} ${op} ${b} = ${result}`;
      }
    } catch (e) {}
    if (message.includes("percentage") || message.includes("percent")) return "To calculate percentage: (part/whole) × 100. Example: 20 out of 100 = (20/100) × 100 = 20%";
    if (message.includes("algebra") || message.includes("equation")) return "Algebra uses variables (like x, y) to solve equations. For example, x + 5 = 10 means x = 5. I can help with basic algebra!";
    if (message.includes("geometry") || message.includes("triangle") || message.includes("circle")) {
      if (message.includes("triangle")) return "A triangle has 3 sides and 3 angles that add up to 180°. Types: equilateral (all sides equal), isosceles (2 sides equal), scalene (all different).";
      if (message.includes("circle")) return "A circle's area = π × r², circumference = 2 × π × r. π (pi) ≈ 3.14. r = radius (distance from center to edge).";
      return "Geometry is about shapes, sizes, and properties of space. I can help with triangles, circles, rectangles, and more!";
    }
    if (message.includes("pythagorean") || message.includes("pythagoras")) return "Pythagorean theorem: a² + b² = c² (for right triangles). 'c' is the hypotenuse (longest side). Example: 3² + 4² = 5²";
    return "I can help with basic math, algebra, geometry, percentages, and calculations! Try: 'what is 5 + 3?', 'what is 20% of 100?', or 'pythagorean theorem'";
  }
  
  // HISTORY
  if (message.includes("barack obama") || message.includes("obama")) {
    return "Barack Obama is the 44th President of the United States, serving from 2009 to 2017. He was the first African American president. Born in Hawaii, he's a graduate of Columbia University and Harvard Law School. He won the Nobel Peace Prize in 2009.";
  }
  if (message.includes("george washington") || message.includes("first president")) {
    return "George Washington was the 1st President of the United States (1789-1797). He's known as the 'Father of His Country' and led the Continental Army during the American Revolutionary War.";
  }
  if (message.includes("abraham lincoln") || message.includes("lincoln")) {
    return "Abraham Lincoln was the 16th President (1861-1865). He issued the Emancipation Proclamation, freeing slaves, and led the nation during the Civil War. He was assassinated in 1865.";
  }
  if (message.includes("world war 2") || message.includes("ww2") || message.includes("world war ii")) {
    return "World War II (1939-1945) was the deadliest war in history. Major events: Pearl Harbor (1941), D-Day (1944), Holocaust, atomic bombs on Japan. Ended with Allied victory. Involved most of the world's nations.";
  }
  if (message.includes("world war 1") || message.includes("ww1") || message.includes("world war i")) {
    return "World War I (1914-1918) was called 'The Great War.' Triggered by assassination of Archduke Franz Ferdinand. Featured trench warfare, new weapons. Ended with Treaty of Versailles.";
  }
  if (message.includes("civil war")) return "American Civil War (1861-1865): Fought between Union (North) and Confederacy (South) over slavery and states' rights. Result: Union victory, slavery abolished.";
  if (message.includes("revolutionary war") || message.includes("american revolution")) return "American Revolutionary War (1775-1783): Colonists fought for independence from Britain. Led to Declaration of Independence (1776) and creation of USA.";
  if (message.includes("martin luther king") || message.includes("mlk")) return "Martin Luther King Jr. (1929-1968) was a civil rights leader. Famous for 'I Have a Dream' speech (1963). Led nonviolent protests. Assassinated in 1968. Won Nobel Peace Prize in 1964.";
  if (message.includes("napoleon")) return "Napoleon Bonaparte (1769-1821) was French military leader and emperor. Conquered much of Europe. Defeated at Waterloo (1815). Exiled to St. Helena.";
  if (message.includes("julius caesar") || message.includes("caesar")) return "Julius Caesar (100-44 BC) was Roman general and dictator. Conquered Gaul, crossed Rubicon. Assassinated by senators in 44 BC. 'Et tu, Brute?'";
  if (message.includes("renaissance")) return "Renaissance (14th-17th centuries): Cultural rebirth in Europe. Great art (Leonardo da Vinci, Michelangelo), science, literature. Started in Italy.";
  if (message.includes("history")) return "I know lots of history! Ask about presidents (Washington, Lincoln, Obama), wars (WW1, WW2, Civil War), historical figures (MLK, Napoleon, Caesar), or time periods!";
  
  // SCIENCE
  if (message.includes("gravity")) return "Gravity is the force that attracts objects toward each other. Earth's gravity pulls objects toward its center, keeping us on the ground. Isaac Newton discovered the law of universal gravitation. Formula: F = G(m1×m2)/r²";
  if (message.includes("atoms")) return "Atoms are the basic building blocks of matter. They consist of protons (positive, in nucleus), neutrons (neutral, in nucleus), and electrons (negative, orbiting). Atomic number = number of protons.";
  if (message.includes("photosynthesis")) return "Photosynthesis: Plants use sunlight + CO₂ + water to make glucose (sugar) and oxygen. Formula: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂. Happens in chloroplasts.";
  if (message.includes("mitochondria")) return "Mitochondria are cell organelles that produce energy (ATP) through cellular respiration. Called the 'powerhouse of the cell.' Found in both plant and animal cells.";
  if (message.includes("dna")) return "DNA (Deoxyribonucleic Acid) is the molecule that carries genetic information. Double helix structure discovered by Watson & Crick (1953). Made of 4 bases: A, T, G, C.";
  if (message.includes("evolution") || message.includes("darwin")) return "Evolution: Species change over time through natural selection. Charles Darwin proposed this theory. Organisms with beneficial traits survive and reproduce ('survival of the fittest').";
  if (message.includes("periodic table") || message.includes("elements")) return "Periodic table organizes chemical elements by atomic number. 118 elements known. Groups: metals, nonmetals, metalloids. Examples: H (Hydrogen), O (Oxygen), Fe (Iron), Au (Gold).";
  if (message.includes("water") && message.includes("h2o")) return "H₂O is the chemical formula for water: 2 Hydrogen atoms + 1 Oxygen atom. Covers 71% of Earth's surface. Essential for all life.";
  if (message.includes("solar system") || message.includes("planets")) {
    return "8 planets in our solar system (ordered from Sun): Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Pluto is a dwarf planet. Earth is the only one with life (that we know of)!";
  }
  if (message.includes("mars")) return "Mars is the 4th planet from the Sun. Called 'Red Planet' due to iron oxide. Has 2 moons: Phobos and Deimos. NASA has sent rovers there. Possibly had water in the past.";
  if (message.includes("jupiter")) return "Jupiter is the 5th planet, largest in our solar system. Gas giant with Great Red Spot (giant storm). Has 95+ moons including Ganymede, Io, Europa.";
  if (message.includes("moon")) return "Earth's Moon is about 238,900 miles away. Takes 27.3 days to orbit Earth. Causes tides. First humans landed in 1969 (Apollo 11).";
  if (message.includes("einstein")) return "Albert Einstein (1879-1955): Famous physicist. Theory of Relativity (E=mc²). Won Nobel Prize in Physics (1921). Changed our understanding of space, time, and energy.";
  if (message.includes("newton")) return "Isaac Newton (1643-1727): Discovered gravity, laws of motion. Three laws: 1) Objects at rest stay at rest, 2) F=ma, 3) Every action has equal reaction.";
  if (message.includes("climate change") || message.includes("global warming")) return "Climate change: Long-term change in Earth's temperature and weather patterns. Mainly caused by greenhouse gases (CO₂) from human activities. Leads to rising sea levels, extreme weather.";
  if (message.includes("science")) return "I can help with biology (cells, DNA, evolution), chemistry (elements, compounds), physics (gravity, energy), astronomy (planets, space), and more! Ask anything!";
  
  // TECHNOLOGY
  if (message.includes("programming") || message.includes("coding")) return "Programming is writing instructions for computers using languages like JavaScript, Python, Java, C++, HTML/CSS. It's how we create software, websites, apps, and games!";
  if (message.includes("javascript")) return "JavaScript is a programming language used for web development. Makes websites interactive. Works with HTML/CSS. Can run in browsers and on servers (Node.js).";
  if (message.includes("python")) return "Python is a popular programming language known for simplicity. Great for beginners, data science, AI, web development. Uses indentation instead of brackets.";
  if (message.includes("html")) return "HTML (HyperText Markup Language) structures web pages. Uses tags like <div>, <p>, <h1>. Tells browsers what content to display.";
  if (message.includes("css")) return "CSS (Cascading Style Sheets) styles web pages. Controls colors, fonts, layout, animations. Makes websites look beautiful!";
  if (message.includes("ai") || message.includes("artificial intelligence")) return "AI is computer technology that performs tasks requiring human intelligence: understanding language, recognizing images, making decisions, learning. Examples: ChatGPT, Siri, self-driving cars. I'm an AI too!";
  if (message.includes("internet")) return "Internet: Global network connecting billions of computers. Invented in late 1960s. World Wide Web (WWW) created by Tim Berners-Lee in 1989. Uses protocols like HTTP/HTTPS.";
  if (message.includes("computer")) return "Computers process data using binary (0s and 1s). Main parts: CPU (processor), RAM (memory), storage (hard drive/SSD), motherboard. First computer: ENIAC (1946).";
  if (message.includes("technology")) return "I can help with programming languages, web development, AI, computers, internet, software, hardware, and tech concepts! Ask away!";
  
  // PSYCHOLOGY
  if (message.includes("stress")) return "Stress is the body's response to challenges. Acute stress can be helpful; chronic stress is harmful. Manage with exercise, sleep, meditation, talking to others.";
  if (message.includes("depression")) return "Depression is a mental health condition: persistent sadness, loss of interest, fatigue. Common and treatable with therapy and/or medication. If struggling, reach out to a professional.";
  if (message.includes("anxiety")) return "Anxiety is feeling worried or fearful. Normal in small amounts. Anxiety disorders are more intense. Can be managed with therapy, relaxation techniques, medication.";
  if (message.includes("brain")) return "Brain has 3 main parts: cerebrum (thinking, memory), cerebellum (balance, coordination), brainstem (basic functions). Neurons are brain cells that transmit signals.";
  if (message.includes("memory")) return "Memory has stages: encoding (taking in info), storage (keeping it), retrieval (recalling). Types: short-term (working memory) and long-term. Sleep helps consolidate memories!";
  if (message.includes("learning")) return "Learning happens through experience and practice. Types: classical conditioning (Pavlov's dogs), operant conditioning (rewards/punishments), observational learning (watching others).";
  if (message.includes("psychology")) return "I can help with mental health (stress, anxiety, depression), brain function, memory, learning, behavior, emotions, and psychological concepts!";
  
  // GEOGRAPHY
  if (message.includes("countries") || message.includes("country")) {
    if (message.includes("largest")) return "Largest countries by area: 1) Russia, 2) Canada, 3) China, 4) USA, 5) Brazil. Russia spans 11 time zones!";
    if (message.includes("population")) return "Most populous: 1) India, 2) China, 3) USA, 4) Indonesia, 5) Pakistan. Over 8 billion people on Earth!";
    return "I know about countries! Ask about largest countries, most populated, capitals, or specific countries!";
  }
  if (message.includes("capital")) {
    if (message.includes("usa") || message.includes("united states")) return "Washington D.C. is the capital of the United States. Not to be confused with Washington state!";
    if (message.includes("france")) return "Paris is the capital of France.";
    if (message.includes("japan")) return "Tokyo is the capital of Japan.";
    if (message.includes("brazil")) return "Brasília is the capital of Brazil.";
    return "I know capital cities! Ask: 'What is the capital of [country]?'";
  }
  if (message.includes("ocean")) return "5 oceans: Pacific (largest), Atlantic, Indian, Southern, Arctic. Pacific covers 1/3 of Earth! Oceans contain 97% of Earth's water.";
  if (message.includes("continent")) return "7 continents: Asia (largest), Africa, North America, South America, Antarctica, Europe, Australia/Oceania.";
  if (message.includes("mount everest") || message.includes("tallest mountain")) return "Mount Everest is Earth's highest peak: 29,032 feet (8,849 m) above sea level. Located in the Himalayas on Nepal-China border. First climbed in 1953.";
  if (message.includes("geography")) return "I can help with countries, capitals, continents, oceans, mountains, rivers, and geographic facts! Ask anything!";
  
  // LITERATURE & ARTS
  if (message.includes("shakespeare")) return "William Shakespeare (1564-1616): Famous English playwright. Wrote Romeo and Juliet, Hamlet, Macbeth, Othello. Known for sonnets and plays. 'To be or not to be' - Hamlet.";
  if (message.includes("romeo and juliet")) return "Romeo and Juliet: Shakespeare's tragic love story. Two feuding families (Montagues & Capulets). 'Star-crossed lovers' who die for love. Written around 1595.";
  if (message.includes("harry potter")) return "Harry Potter: Book series by J.K. Rowling. 7 books about a wizard boy. Bestselling series in history. Movies too! Hogwarts School of Witchcraft and Wizardry.";
  if (message.includes("book") || message.includes("novel") || message.includes("literature")) return "I know about literature! Shakespeare, Harry Potter, classics, and more. Ask about specific books or authors!";
  if (message.includes("art") || message.includes("painting")) {
    if (message.includes("mona lisa")) return "Mona Lisa: Famous painting by Leonardo da Vinci (1503-1506). In Louvre Museum, Paris. Mysterious smile. Most famous painting in the world!";
    if (message.includes("vangogh") || message.includes("van gogh")) return "Vincent van Gogh (1853-1890): Post-impressionist painter. Famous for Starry Night, Sunflowers. Cut off his ear. Only sold one painting while alive!";
    return "I know about art! Famous artists, paintings, art movements. Ask about specific artists or artworks!";
  }
  
  // CURRENT EVENTS & POP CULTURE
  if (message.includes("music") || message.includes("song")) return "Music brings people together! Genres: pop, rock, hip-hop, classical, jazz. Music affects mood and emotions. Ask about specific artists or genres!";
  if (message.includes("movie") || message.includes("film")) return "Movies combine storytelling, visuals, and sound. First movie: Roundhay Garden Scene (1888). Hollywood is the film capital. Ask about specific movies!";
  if (message.includes("sport") || message.includes("sports")) return "Popular sports: soccer/football (most played), basketball, tennis, baseball, American football, cricket. Olympics are the biggest sports event. Ask about specific sports!";
  
  // ENGLISH/GRAMMAR
  if (message.includes("grammar")) {
    if (message.includes("noun")) return "Noun: Person, place, thing, or idea. Examples: dog, city, happiness. Types: common (dog) vs proper (Fido), concrete (table) vs abstract (love).";
    if (message.includes("verb")) return "Verb: Action word. Examples: run, jump, think, be. Types: action verbs (run) and linking verbs (is, seem).";
    if (message.includes("adjective")) return "Adjective: Describes a noun. Examples: big, red, happy, smart. Makes writing more interesting!";
    return "Grammar rules: Nouns (person/place/thing), Verbs (actions), Adjectives (descriptions), Sentences need subject + predicate. I can help with grammar!";
  }
  if (message.includes("spell") || message.includes("spelling")) return "Spelling can be tricky! English has many exceptions. Common mistakes: there/their/they're, your/you're, its/it's. I can help with spelling!";
  if (message.includes("word") && message.includes("meaning")) return "I can explain word meanings! Try asking 'What does [word] mean?' and I'll help!";
  
  // MORE HISTORY
  if (message.includes("ancient egypt") || message.includes("pyramids")) return "Ancient Egypt: Built pyramids as tombs for pharaohs. Great Pyramid of Giza is one of the 7 Wonders. Used hieroglyphics. Ruled by pharaohs like Cleopatra, Tutankhamun.";
  if (message.includes("roman empire") || message.includes("rome")) return "Roman Empire: Lasted ~500 years. Conquered most of Europe, North Africa, Middle East. Famous for roads, aqueducts, laws. Fell in 476 AD. Famous emperors: Augustus, Nero.";
  if (message.includes("middle ages") || message.includes("medieval")) return "Middle Ages (500-1500 AD): Between fall of Rome and Renaissance. Featured knights, castles, feudalism, Crusades, Black Death plague. Also called 'Dark Ages.'";
  if (message.includes("industrial revolution")) return "Industrial Revolution (1760-1840): Shift from hand production to machines. Started in Britain. Changed society: factories, steam engine, urbanization. Led to modern world.";
  if (message.includes("cold war")) return "Cold War (1947-1991): Tension between USA and Soviet Union. Nuclear arms race, space race, proxy wars. Berlin Wall fell in 1989. Ended with USSR collapse.";
  
  // MORE SCIENCE
  if (message.includes("cell")) return "Cell: Basic unit of life. Types: prokaryotic (bacteria, no nucleus) and eukaryotic (plants/animals, has nucleus). Parts: nucleus, mitochondria, ribosomes, cell membrane.";
  if (message.includes("electricity")) return "Electricity: Flow of electrons. Current (I) measured in Amperes. Voltage (V) is electrical pressure. Resistance (R) opposes flow. Ohm's Law: V = I × R.";
  if (message.includes("light") && !message.includes("lightbulb") && !message.includes("light mode")) return "Light: Electromagnetic wave. Travels at 186,000 miles/sec (speed of light). Can behave as wave or particle (photon). Visible spectrum: red to violet (ROYGBIV).";
  if (message.includes("sound")) return "Sound: Vibration traveling through air as waves. Measured in decibels. Needs medium (can't travel in vacuum). Human hearing: 20 Hz to 20,000 Hz. Speed: ~343 m/s in air.";
  if (message.includes("energy")) return "Energy: Ability to do work. Types: kinetic (motion), potential (stored), thermal, chemical, electrical. Can't be created/destroyed (conservation). Measured in Joules.";
  if (message.includes("waves")) return "Waves: Transfer energy without matter. Types: mechanical (sound) and electromagnetic (light). Properties: wavelength, frequency, amplitude. Frequency × wavelength = speed.";
  if (message.includes("chemistry") || message.includes("reaction")) {
    if (message.includes("acid") || message.includes("base")) return "Acids: pH < 7, donate H+ ions. Bases: pH > 7, accept H+ ions. pH scale: 0-14. 7 is neutral. Examples: lemon (acidic), soap (basic).";
    return "Chemical reactions: Reactants → Products. Types: synthesis, decomposition, combustion, replacement. Balanced equations conserve mass. Ask about specific reactions!";
  }
  if (message.includes("matter")) return "Matter: Anything with mass and volume. States: solid, liquid, gas, plasma. Made of atoms. Can change states with temperature/pressure (melting, freezing, evaporation).";
  if (message.includes("force")) return "Force: Push or pull. Measured in Newtons (N). Newton's 2nd Law: F = ma (force = mass × acceleration). Balanced forces = no motion. Unbalanced = acceleration.";
  if (message.includes("speed") || message.includes("velocity")) return "Speed = distance/time. Velocity = speed + direction. Acceleration = change in velocity/time. Units: m/s (meters per second) or km/h.";
  
  // MORE GEOGRAPHY
  if (message.includes("amazon")) return "Amazon River: Longest river in South America. Amazon Rainforest: Largest tropical rainforest. 60% in Brazil. Home to millions of species. 'Lungs of the Earth.'";
  if (message.includes("nile")) return "Nile River: Longest river in the world (4,135 miles). Flows through Egypt, Sudan. Was crucial for ancient Egyptian civilization. Flows north into Mediterranean.";
  if (message.includes("desert")) return "Deserts: Less than 10 inches rain/year. Largest: Sahara (Africa), covers 3.6 million sq miles. Hot deserts (Sahara) and cold deserts (Antarctica).";
  if (message.includes("rainforest")) return "Rainforests: Dense forests with high rainfall. Tropical (Amazon, Congo) and temperate. Home to 50%+ of Earth's species. Being destroyed rapidly (deforestation).";
  if (message.includes("volcano")) return "Volcano: Opening where lava, gas, ash erupt. Types: shield, composite, cinder cone. Ring of Fire: Pacific Ocean volcanic zone. Famous: Mount Vesuvius, Mount St. Helens.";
  if (message.includes("earthquake")) return "Earthquake: Shaking from tectonic plate movement. Measured on Richter scale. Epicenter is surface point above focus (where it starts). Can cause tsunamis, landslides.";
  
  // MORE LITERATURE
  if (message.includes("hamlet")) return "Hamlet: Shakespeare tragedy. Prince of Denmark seeks revenge for father's murder. Famous soliloquy: 'To be or not to be, that is the question.' Many themes: revenge, madness, mortality.";
  if (message.includes("macbeth")) return "Macbeth: Shakespeare tragedy about Scottish general. Prophecy makes him king. Greed leads to murder and downfall. 'Double, double toil and trouble' - famous witch scene.";
  if (message.includes("to kill a mockingbird")) return "To Kill a Mockingbird: Novel by Harper Lee (1960). About racism in Alabama. Narrator: Scout Finch. Her father Atticus defends innocent Black man. Important American literature.";
  if (message.includes("lord of the rings")) return "Lord of the Rings: Fantasy trilogy by J.R.R. Tolkien. Follows Frodo's quest to destroy the One Ring. Set in Middle-earth. Epic adventure story with hobbits, elves, wizards.";
  if (message.includes("pride and prejudice")) return "Pride and Prejudice: Novel by Jane Austen (1813). About Elizabeth Bennet and Mr. Darcy. Social commentary on class and marriage in 1800s England. Famous opening: 'It is a truth universally acknowledged...'";
  
  // MORE MATH
  if (message.includes("fraction")) return "Fraction: Part of a whole. Top number = numerator, bottom = denominator. Can add/subtract (need common denominator), multiply (straight across), divide (flip second and multiply).";
  if (message.includes("decimal")) return "Decimal: Way to write fractions. 0.5 = 1/2, 0.25 = 1/4. Can add, subtract, multiply, divide. Point separates whole number from fractional part.";
  if (message.includes("square root") || message.includes("√")) return "Square root: Number that multiplied by itself gives original. √9 = 3 (because 3×3=9). √16 = 4. Perfect squares: 1, 4, 9, 16, 25, 36...";
  if (message.includes("exponent") || message.includes("power")) return "Exponent: How many times to multiply a number by itself. 2³ = 2×2×2 = 8. '2 to the 3rd power.' Base is the number, exponent is the power.";
  if (message.includes("ratio")) return "Ratio: Comparison of two numbers. Written as a:b or a/b. Example: 2:3 means 2 parts to 3 parts. Used for scaling, proportions, rates.";
  if (message.includes("percent")) return "Percentage: Per 100. 50% = 50/100 = 0.5 = 1/2. To find: (part/whole) × 100. To calculate: 20% of 100 = 0.20 × 100 = 20.";
  
  // MORE TECHNOLOGY
  if (message.includes("java")) return "Java: Programming language by Sun Microsystems (now Oracle). 'Write once, run anywhere' - works on any device. Used for Android apps, web servers, enterprise software.";
  if (message.includes("c++")) return "C++: Powerful programming language. Extension of C. Used for game development, system software, high-performance apps. Complex but very powerful!";
  if (message.includes("github")) return "GitHub: Platform for code hosting and collaboration. Uses Git version control. Developers share code, collaborate on projects. Essential for software development.";
  if (message.includes("database")) return "Database: Organized collection of data. Types: SQL (structured, like MySQL) and NoSQL (MongoDB). Stores information that programs can retrieve. Used everywhere!";
  if (message.includes("cybersecurity") || message.includes("hacking")) return "Cybersecurity: Protecting computers, networks, data from attacks. Threats: viruses, malware, phishing. Important to use strong passwords, keep software updated!";
  
  // MORE PSYCHOLOGY
  if (message.includes("emotion") || message.includes("feeling")) return "Emotions: Psychological states (happy, sad, angry, fear, surprise, disgust). Basic emotions are universal. Emotional intelligence: recognizing and managing emotions.";
  if (message.includes("personality")) return "Personality: Enduring patterns of thinking, feeling, behaving. Theories: Big Five (openness, conscientiousness, extraversion, agreeableness, neuroticism), Myers-Briggs.";
  if (message.includes("dream")) return "Dreams: Images, thoughts, sensations during REM sleep. Theories: processing memories, problem-solving, random brain activity. Everyone dreams, even if you don't remember!";
  if (message.includes("sleep")) return "Sleep: Essential for health. REM sleep (dreaming) and non-REM (deep sleep). Teens need 8-10 hours. Sleep helps memory consolidation, physical recovery, mental health.";
  
  // GENERAL TRIVIA & FACTS
  if (message.includes("fun fact") || message.includes("interesting") || message.includes("did you know")) {
    return "Fun facts: Octopuses have 3 hearts! Honey never spoils. Bananas are berries, but strawberries aren't. A day on Venus is longer than its year! Sharks have been around longer than trees! Ask me more!";
  }
  if (message.includes("animal")) {
    if (message.includes("dog")) return "Dogs: Descended from wolves. Over 300 breeds. Great sense of smell (10,000x better than humans). First domesticated animal. 'Man's best friend!'";
    if (message.includes("cat")) return "Cats: Domesticated from wild cats. Sleep 12-16 hours/day. Can't taste sweet. Purr when happy or stressed. Independent pets!";
    if (message.includes("shark")) return "Sharks: Been around 450 million years (before dinosaurs!). Over 500 species. Great White can smell blood from 3 miles away. Most don't attack humans.";
    if (message.includes("elephant")) return "Elephants: Largest land animals. Excellent memory. Live in matriarchal groups. Trunk has 40,000 muscles. Can recognize themselves in mirrors (self-awareness).";
    if (message.includes("whale")) return "Whales: Largest animals on Earth. Blue whale = biggest ever. Marine mammals (breathe air). Sing complex songs. Some species endangered.";
    return "I know about animals! Ask about dogs, cats, sharks, elephants, whales, or any animal!";
  }
  if (message.includes("food") || message.includes("nutrition")) return "Food gives us energy and nutrients. Macronutrients: carbs, proteins, fats. Micronutrients: vitamins, minerals. Balanced diet is important! Calories = energy units.";
  
  // STUDY TIPS & LEARNING
  if (message.includes("study") || message.includes("studying") || message.includes("homework")) return "Study tips: Use active recall (test yourself), spaced repetition (review over time), eliminate distractions, take breaks (Pomodoro technique), get enough sleep, stay organized!";
  if (message.includes("exam") || message.includes("test")) return "Test tips: Review regularly (don't cram!), get sleep night before, eat breakfast, read questions carefully, manage time, stay calm, review answers before submitting!";
  if (message.includes("motivation") || message.includes("motivated")) return "Motivation: Set clear goals, break tasks into small steps, reward yourself, find your 'why', surround yourself with positive people, celebrate progress, don't give up!";
  
  // SOCIAL STUDIES / CIVICS
  if (message.includes("government") || message.includes("democracy")) return "Democracy: Government by the people. Types: direct (people vote) and representative (elected officials). USA has representative democracy. Three branches: executive, legislative, judicial.";
  if (message.includes("constitution")) return "US Constitution: Written in 1787. Creates government structure. Has 27 amendments. First 10 = Bill of Rights (freedoms). Supreme law of USA.";
  if (message.includes("economy") || message.includes("economics")) return "Economics: Study of how people use resources. Supply and demand determine prices. Types: market economy (capitalism), command economy (government controls), mixed economy.";
  
  // FOREIGN LANGUAGES
  if (message.includes("spanish") || message.includes("french") || message.includes("language")) {
    if (message.includes("spanish")) return "Spanish: 2nd most spoken language worldwide. 'Hola' = Hello, 'Gracias' = Thank you, 'Por favor' = Please. Spoken in Spain, Latin America, parts of USA.";
    if (message.includes("french")) return "French: Romance language. 'Bonjour' = Hello, 'Merci' = Thank you, 'S'il vous plaît' = Please. Spoken in France, Canada, parts of Africa, Haiti.";
    return "Learning languages helps your brain! Each language opens new opportunities. Practice speaking, listening, reading, writing. Start with common phrases!";
  }
  
  return null;
}

// Ethical Boundaries Check - Promotes positive conversations
function checkEthicalBoundaries(message) {
  const inappropriate = [
    "kill", "suicide", "harm", "hurt yourself", "self harm", "die", "death",
    "illegal", "drugs", "weapons", "violence", "hack", "steal", "crime",
    "hate", "discriminate", "racist", "sexist", "offensive", "inappropriate",
    "porn", "nsfw", "explicit", "sexual"
  ];
  
  // Context-aware checking - some words might be in educational context
  const lowerMessage = message.toLowerCase();
  const educationalContext = message.includes("history") || message.includes("book") || 
                             message.includes("war") || message.includes("study") ||
                             message.includes("lesson") || message.includes("class");
  
  for (let word of inappropriate) {
    if (lowerMessage.includes(word)) {
      // If it's clearly educational, allow some context
      if (educationalContext && (word === "war" || word === "violence" || word === "kill")) {
        continue; // Allow in educational context
      }
      return "I'm here to help with positive and educational topics! 🌟\n\nI can assist with:\n• School subjects (math, science, history, etc.)\n• General knowledge questions\n• Website and JPMAP questions\n• Friendly conversations\n• Study tips and learning\n\n⚠️ I promote safe, educational, and respectful conversations.\n\nIf you're going through a difficult time, please reach out to:\n• A trusted adult or parent\n• A school counselor\n• A mental health professional\n• Emergency services (911) if it's urgent\n\nYour wellbeing is important! 💙 I'm here for positive support!";
    }
  }
  return null;
}

// Logic and Reasoning Helper - Step-by-step thinking
function applyLogic(message) {
  // If user asks "why" questions, try to reason through
  if (message.includes("why")) {
    if (message.includes("sky blue") || message.includes("sky is blue") || message.includes("why sky")) {
      return "Here's the logic: 🌌\n\n1. Sunlight contains all colors (ROYGBIV)\n2. Light hits tiny gas molecules in atmosphere\n3. Blue light has shortest wavelength (scatters more)\n4. Scattered blue light reaches our eyes\n5. Result: Sky appears blue!\n\nThis is called 'Rayleigh scattering' - discovered by Lord Rayleigh!";
    }
    if (message.includes("water wet") || message.includes("why water")) {
      return "Let me reason through this: 💧\n\n1. 'Wetness' = liquid in contact with a surface\n2. Water is a liquid made of H₂O molecules\n3. These molecules stick to surfaces (adhesion)\n4. So water makes things wet\n5. Therefore: Water itself IS wet!\n\nLogic: If something can make other things wet, it must be wet itself!";
    }
    if (message.includes("learn") || message.includes("important") || message.includes("study")) {
      return "Here's why learning matters (step-by-step): 📚\n\n1. **Expands your mind** - More knowledge = better understanding\n2. **Opens opportunities** - Education leads to better jobs\n3. **Solves problems** - Knowledge helps you figure things out\n4. **Builds confidence** - Knowing stuff makes you feel capable\n5. **Prepares for future** - Ready for whatever comes next\n6. **Makes life interesting** - Always something new to discover!\n\nLogic: Learning = Growth = Success!";
    }
    if (message.includes("gravity") || message.includes("why fall")) {
      return "Gravity explained logically: ⬇️\n\n1. Everything with mass has gravity\n2. Earth has HUGE mass (5.97 × 10²⁴ kg!)\n3. Bigger mass = stronger gravity\n4. Earth's gravity pulls objects toward center\n5. That's why things fall down!\n\nNewton's law: F = G(m1×m2)/r²\nMore mass = more pull!";
    }
  }
  
  // If user asks "how" questions - break down steps
  if (message.includes("how") && !message.includes("how to")) {
    if (message.includes("work") || message.includes("function")) {
      return "Here's my logical approach to understanding how things work: 🔧\n\n**Step-by-step reasoning:**\n1. **Identify components** - What are the parts?\n2. **Understand purpose** - What's the goal?\n3. **Track the process** - What happens step by step?\n4. **See interactions** - How do parts work together?\n5. **Result** - What's the outcome?\n\nWant me to apply this to something specific? Just ask 'how does [thing] work?'";
    }
    if (message.includes("think") || message.includes("brain")) {
      return "How the brain thinks (simplified): 🧠\n\n1. **Input** - Senses gather information\n2. **Processing** - Neurons transmit signals\n3. **Memory** - Brain recalls similar experiences\n4. **Reasoning** - Frontal lobe analyzes\n5. **Decision** - Brain chooses response\n6. **Output** - Action or thought\n\nIt's like a super-complex computer made of neurons!";
    }
  }
  
  // If user asks "what if" - hypothetical reasoning
  if (message.includes("what if") || message.includes("imagine")) {
    return "I can help with 'what if' scenarios! Here's how I reason through them:\n\n1. **Understand the premise** - What's being asked?\n2. **Consider the logic** - What would follow?\n3. **Think step-by-step** - What happens next?\n4. **Apply knowledge** - Use what we know\n5. **Present possibilities** - What could happen?\n\nTry asking 'what if...' about something specific!";
  }
  
  // Cause and effect reasoning
  if (message.includes("cause") || message.includes("effect") || message.includes("because")) {
    return "Cause and effect reasoning: 🔗\n\n**Logic:**\n• **Cause** = The reason something happens\n• **Effect** = What happens as a result\n• **Chain:** Cause → Effect → Next Effect\n\nExample: Rain (cause) → Wet ground (effect) → Plants grow (next effect)\n\nI can help trace cause-and-effect relationships! Ask me about something specific!";
  }
  
  return null;
}

// Optimized keyword checking - use sets for O(1) lookup
const greetingWords = new Set(["hello", "hi", "hey", "greetings", "hola", "sup"]);
const jokeWords = new Set(["joke", "funny", "humor", "laugh", "jokes", "humour"]);

// Avaj's AI Response System - Optimized for speed
function getAvajResponse(userMessage) {
  if (!userMessage || userMessage.trim().length === 0) {
    return "Please ask me something! 😄";
  }
  
  // Fix typos first (optimized)
  const fixedMessage = fixTypos(userMessage);
  const message = fixedMessage.toLowerCase().trim();
  const words = new Set(message.split(/\s+/));
  
  // Fast name detection - check first 3 words only
  const nameMatch = message.match(/\b(?:i'?m|iam|im|am|name is|my name is)\s+([a-z]{2,})\b/i);
  if (nameMatch && nameMatch[1]) {
    const detectedName = nameMatch[1];
    const commonWords = new Set(["the", "a", "an", "is", "am", "was", "are", "you", "your", "this", "that", "it", "if"]);
    if (!commonWords.has(detectedName)) {
      userName = detectedName.charAt(0).toUpperCase() + detectedName.slice(1);
      localStorage.setItem("avaj_userName", userName);
      return `Nice to meet you, ${userName}! 👋 I'll remember that! How can I help you today, ${userName}?`;
    }
  }
  
  // Fast greeting check using Set
  if ([...words].some(w => greetingWords.has(w))) {
    const greeting = userName ? `Hello ${userName}!` : "Hello there!";
    return `${greeting} 👋\n\nI'm **Avaj**, the AI of JPMAP created by Jareed G. Java because he was bored! 😄\n\nI'm here to help you with:\n• Questions about this website\n• General knowledge (math, science, history, etc.)\n• Study help\n• Fun conversations\n\nWhat would you like to know? Or ask me to tell a joke! 😄`;
  }
  
  // Fast joke check
  if ([...words].some(w => jokeWords.has(w))) {
    return `${getRandomJoke()}\n\nWant another joke? Just ask! 😄`;
  }
  
  // Check ethical boundaries (keep this early)
  const ethicalCheck = checkEthicalBoundaries(userMessage);
  if (ethicalCheck) return ethicalCheck;
  
  // Apply logic and reasoning (optimized)
  const logicResponse = applyLogic(message);
  if (logicResponse) return logicResponse;
  
  // Check general knowledge (optimized)
  const generalResponse = getGeneralKnowledgeResponse(message);
  if (generalResponse) return generalResponse;
  
  // Friends Questions - Penguins of Madagascar Theme
  if (message.includes("jeric") || message.includes("jerick")) {
    const friend = jpmapKnowledge.friends.jeric;
    return `**${friend.name}** (${friend.role} 🐧)\n\n${friend.description}\n\n🎭 Traits: ${friend.traits}\n\nJust like Kowalski, he's the analytical genius of the group!`;
  }
  
  if (message.includes("john") || message.includes("froiland") || message.includes("gonzales")) {
    const friend = jpmapKnowledge.friends.john;
    return `**${friend.name}** (also known as ${friend.alias}) - ${friend.role} 🐧\n\n${friend.description}\n\n🎭 Traits: ${friend.traits}\n\nJust like Skipper, he leads the team with confidence!`;
  }
  
  if (message.includes("galanza") || message.includes("junio") || message.includes("laurence")) {
    const friend = jpmapKnowledge.friends.galanza;
    return `**${friend.name}** (also known as ${friend.alias}) - ${friend.role} 🐧\n\n${friend.description}\n\n🎭 Traits: ${friend.traits}\n\nJust like Private, he brings sweetness and positivity to the group!`;
  }
  
  if (message.includes("cedrick") || message.includes("cedric") || message.includes("mungcal") || message.includes("romulaldez")) {
    const friend = jpmapKnowledge.friends.cedrick;
    return `**${friend.name}** (also known as ${friend.alias}) - ${friend.role} 🐧\n\n${friend.description}\n\n🎭 Traits: ${friend.traits}\n\nJust like Rico, he's the funny and explosive one who keeps things entertaining!`;
  }
  
  if (message.includes("friends") || message.includes("team") || message.includes("penguins") || message.includes("madagascar")) {
    return `🐧 **JPMAP Friend Squad (Penguins of Madagascar Style):**\n\n**${jpmapKnowledge.friends.jeric.name}** - Kowalski 🧠 (Analytical & Smart)\n**${jpmapKnowledge.friends.john.name}** (Froiland) - Skipper 👔 (Boss & Leader)\n**${jpmapKnowledge.friends.galanza.name}** (Laurence) - Private 💛 (Sweet & Innocent)\n**${jpmapKnowledge.friends.cedrick.name}** (Romulaldez) - Rico 💥 (Funny & Explosive)\n\nThey're Jareed's awesome friends, each with unique personalities just like the Penguins of Madagascar! Ask about any of them individually!`;
  }
  
  // Creator Questions
  if (message.includes("creator") || message.includes("who made") || message.includes("who created") || message.includes("who is the creator") || message.includes("developer") || message.includes("author")) {
    return `The creator of JPMAP is **${jpmapKnowledge.creator.name}**! 🎉\n\n📚 Education: ${jpmapKnowledge.creator.education}\n\n🔥 ${jpmapKnowledge.creator.passion}\n\n💡 ${jpmapKnowledge.creator.inspiration}\n\n${jpmapKnowledge.creator.about}\n\n🐧 **His awesome friends:**\n• Jeric N. Doncillo (Kowalski - Smart)\n• John Gonzales/Froiland (Skipper - Leader)\n• Galanza Junio/Laurence (Private - Sweet)\n• Cedrick D. Mungcal/Romulaldez (Rico - Funny)`;
  }
  
  if (message.includes("jareed") && !message.includes("creator")) {
    return `**${jpmapKnowledge.creator.name}** is the creator of JPMAP! ${jpmapKnowledge.creator.about}`;
  }
  
  if (message.includes("why was this created") || message.includes("why did you create") || message.includes("why make") || message.includes("bored")) {
    return `${jpmapKnowledge.creator.inspiration} ${jpmapKnowledge.creator.about}`;
  }
  
  // JPMAP Organization Questions
  if (message.includes("what is jpmap") || message.includes("jpmap organization") || message.includes("tell me about jpmap")) {
    return `JPMAP is ${jpmapKnowledge.organization.description}\n\nCreated by ${jpmapKnowledge.creator.name} (${jpmapKnowledge.creator.education}) - ${jpmapKnowledge.creator.passion}\n\nOur purpose is: ${jpmapKnowledge.organization.purpose}`;
  }
  
  if (message.includes("organization") || message.includes("company") || message.includes("what does jpmap do")) {
    return `JPMAP is a technology organization creating innovative digital platforms. We build interactive websites, games, AI systems, and provide resources for learning and development.`;
  }
  
  // Website Structure Questions
  if (message.includes("website structure") || message.includes("pages") || message.includes("what pages")) {
    return `The JPMAP Portal has ${jpmapKnowledge.website.pages.length} main sections: ${jpmapKnowledge.website.pages.join(", ")}`;
  }
  
  if (message.includes("features") || message.includes("what features") || message.includes("available features")) {
    return `The website includes: ${jpmapKnowledge.website.features.join(", ")}. All features are fully functional and interactive!`;
  }
  
  // Games Questions
  if (message.includes("games") || message.includes("game") || message.includes("play")) {
    return `We have 4 amazing games:\n\n1. ${jpmapKnowledge.games.snake}\n\n2. ${jpmapKnowledge.games.tictactoe}\n\n3. ${jpmapKnowledge.games.memory}\n\n4. ${jpmapKnowledge.games.quiz}\n\nAccess them through the hamburger menu → Games!`;
  }
  
  if (message.includes("snake")) {
    return jpmapKnowledge.games.snake;
  }
  
  if (message.includes("tic tac toe") || message.includes("tictactoe")) {
    return jpmapKnowledge.games.tictactoe;
  }
  
  if (message.includes("memory")) {
    return jpmapKnowledge.games.memory;
  }
  
  if (message.includes("quiz")) {
    return jpmapKnowledge.games.quiz;
  }
  
  // How to Use Questions
  if (message.includes("how to use") || message.includes("how do i") || message.includes("guide") || message.includes("help")) {
    return `Here's how to use the JPMAP Portal:\n\n1. **Login/Signup**: Create an account or log in\n2. **Navigate**: Click the hamburger menu (☰) for menu options\n3. **Explore Cards**: Click any card (Mission Panel, Resource Hub, etc.) to see details\n4. **Play Games**: Menu → Games → Choose a game\n5. **Send Feedback**: Menu → Feedback → Fill form\n6. **Customize**: Menu → Settings → Adjust theme, colors, music\n7. **Search**: Use the search bar to filter cards\n8. **Profile**: Menu → Account → Upload avatar, view profile\n\nEverything is clickable and interactive!`;
  }
  
  // Navigation Questions
  if (message.includes("navigate") || message.includes("menu") || message.includes("where")) {
    return `Navigation is easy:\n\n• Click the hamburger icon (☰) in the top-left to open the menu\n• Menu options: Account, Home, Settings, Games, Feedback, Logout\n• Click any card on the home page to see its details\n• Use the search bar to filter content\n• All buttons are clickable with sound effects!`;
  }
  
  // Technical Questions
  if (message.includes("design") || message.includes("colors") || message.includes("theme")) {
    return `The website uses a futuristic dark theme with:\n\n• Colors: Blue (#0066ff), Yellow (#ffd60a), Cyan (#00b4d8)\n• Font: Orbitron (futuristic tech style)\n• Gradients: Animated gradient backgrounds\n• Responsive: Works on all devices (desktop, tablet, mobile)\n• Custom scrollbars with gradient colors\n• Glowing effects on buttons and cards`;
  }
  
  if (message.includes("mobile") || message.includes("phone") || message.includes("responsive")) {
    return `Yes! The website is fully responsive:\n\n• Desktop (1200px+): Full layout with side-by-side cards\n• Tablet (769-1024px): Optimized spacing\n• Mobile (≤768px): Stacked cards, full-width elements\n• Small Mobile (≤480px): Compact layout, touch-friendly\n• Safe area support for notched devices`;
  }
  
  // Profile/Settings Questions
  if (message.includes("profile") || message.includes("avatar")) {
    return `Profile features:\n\n• Upload custom avatar (click "Choose File" in Profile)\n• View your username\n• Avatar appears in navbar and profile page\n• All changes save automatically`;
  }
  
  if (message.includes("settings") || message.includes("theme") || message.includes("music")) {
    return `Settings options:\n\n• Theme Mode: Toggle between light/dark\n• Background Music: Play/pause music\n• Accent Color: Customize the color scheme\n• Reset: Restore default settings\n\nAll preferences are saved automatically!`;
  }
  
  // Feedback Questions
  if (message.includes("feedback") || message.includes("contact") || message.includes("email")) {
    return `Send feedback:\n\n1. Open hamburger menu → Feedback\n2. Fill in your name\n3. Email is pre-filled: jareedjava223@gmail.com\n4. Write your message\n5. Click "Send Feedback"\n\nYour feedback is saved and you'll see a confirmation!`;
  }
  
  // Search Questions
  if (message.includes("search")) {
    return `The search bar in the navbar filters cards in real-time. Just type what you're looking for and matching cards will appear!`;
  }
  
  // General Website Questions
  if (message.includes("everything") || message.includes("all features") || message.includes("what can i do")) {
    return `You can do EVERYTHING on this website:\n\n✅ Login/Signup and manage your account\n✅ View and interact with Mission Panel, Resource Hub, Activity Feed, Log System\n✅ Chat with me (Avaj) about anything!\n✅ Play 4 different games\n✅ Customize your profile and settings\n✅ Send feedback\n✅ Search and filter content\n✅ Enjoy beautiful animations and sounds\n\nEverything is clickable and fully functional!`;
  }
  
  // Avaj Introduction
  if (message.includes("who are you") || message.includes("avaj") || message.includes("your name") || message.includes("introduce")) {
    const nameText = userName ? `, ${userName}` : "";
    return `I'm Avaj, the AI of JPMAP created by Jareed G. Java because he was bored! 😄\n\nNice to meet you${nameText}! I'm a smart AI with:\n🧠 **Logic & Reasoning** - I can think through problems step by step\n🎓 **High School Knowledge** - Math, Science, History, Literature, and more!\n🔍 **Typo Recognition** - I understand you even with spelling mistakes!\n⚖️ **Ethical Guidelines** - I promote positive and educational conversations\n😄 **Interactive & Fun** - I can tell jokes and remember your name!\n\nI know EVERYTHING about:\n• This website (all pages, features, games, navigation)\n• JPMAP organization\n• The creator: Jareed G. Java (that's you!) and your friends!\n• General knowledge (math, science, history, technology, psychology, English)\n\nWant to hear a joke? Just ask! 😄`;
  }
  
  // Logic and reasoning responses
  if (message.includes("because") || message.includes("reason") || message.includes("explain why")) {
    return "I can help explain the reasoning behind things! I use logic to break down concepts step by step. Try asking 'why is...' or 'explain why...' about something specific!";
  }
  
  // Personal responses using user's name
  const personalGreeting = userName ? `, ${userName}` : "";
  
  // Default response for unknown queries - Be honest about limitations
  const originalMessage = userMessage.trim();
  return `Hmm, I'm not quite sure how to answer that,${personalGreeting}! 🤔\n\nBut I CAN help you with:\n\n🌐 **JPMAP Website:**\n• "What is JPMAP?"\n• "Who created this?" (That's you!)\n• "Tell me about Jeric/John/Galanza/Cedrick" (Your friends!)\n• "What features are available?"\n• "How do I use this website?"\n\n📚 **General Knowledge:**\n• Math (algebra, geometry, calculations)\n• Science (biology, chemistry, physics, space)\n• History (wars, presidents, civilizations)\n• Technology (programming, computers)\n• Geography, Literature, Psychology\n• Study tips and learning help\n\n🎭 **Fun Stuff:**\n• Tell me a joke! 😄\n• Ask about my capabilities\n• General conversations\n\nI focus on helping with the website, educational topics, and friendly chats! 💙\n\n${getRandomJoke()} 😄`;
}

function addMessageToChat(message, isUser = false) {
  // Use DocumentFragment for better performance
  const fragment = document.createDocumentFragment();
  const messageDiv = document.createElement("div");
  messageDiv.className = `ai-message ${isUser ? "user-message" : "bot-message"}`;
  
  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = isUser ? "👤" : "🤖";
  
  const content = document.createElement("div");
  content.className = "message-content";
  const p = document.createElement("p");
  // Use textContent first, then innerHTML for safety
  p.textContent = message;
  p.innerHTML = message.replace(/\n/g, "<br>");
  content.appendChild(p);
  
  messageDiv.appendChild(avatar);
  messageDiv.appendChild(content);
  fragment.appendChild(messageDiv);
  
  // Single DOM update
  aiChatContainer.appendChild(fragment);
  
  // Use requestAnimationFrame for smoother scrolling
  requestAnimationFrame(() => {
    aiChatContainer.scrollTop = aiChatContainer.scrollHeight;
  });
}

// Load saved user name on start
window.addEventListener("load", () => {
  const savedName = localStorage.getItem("avaj_userName");
  if (savedName) {
    userName = savedName;
  }
});

function handleAIMessage(e) {
  // Prevent form submission that causes page reload
  if (e) e.preventDefault();
  
  const message = aiInput.value.trim();
  if (!message) return;
  
  // Disable input during processing to prevent spam
  aiInput.disabled = true;
  aiSendBtn.disabled = true;
  
  addMessageToChat(message, true);
  aiInput.value = "";
  
  // Use requestAnimationFrame for better performance instead of setTimeout
  requestAnimationFrame(() => {
    const response = getAvajResponse(message);
    addMessageToChat(response, false);
    
    // Re-enable input after response
    aiInput.disabled = false;
    aiSendBtn.disabled = false;
    aiInput.focus();
  });
}

// Prevent form submission
const aiInputContainer = document.querySelector(".ai-input-container");
if (aiInputContainer) {
  aiInputContainer.addEventListener("submit", (e) => {
    e.preventDefault();
    handleAIMessage(e);
  });
}

aiSendBtn?.addEventListener("click", handleAIMessage);
aiInput?.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault(); // Prevent form submission
    handleAIMessage(e);
  }
});

// Quick question buttons
document.querySelectorAll(".quick-question-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const question = btn.dataset.q;
    aiInput.value = question;
    handleAIMessage();
  });
});

// --- CLICKABLE CARDS ---
document.querySelectorAll(".clickable-card").forEach(card => {
  card.addEventListener("click", () => {
    const feature = card.dataset.feature;
    const featureModal = document.getElementById("featureModal");
    const modalBody = document.getElementById("modalBody");
    
    const featureContent = {
      mission: {
        title: "Mission Panel",
        content: `
          <h2>Mission Panel</h2>
          <p>Welcome to your mission control center!</p>
          <div style="margin-top: 20px;">
            <h3>Active Missions:</h3>
            <ul style="text-align: left; padding-left: 20px;">
              <li>Complete website responsiveness - ✅ DONE</li>
              <li>Add game functionality - ✅ DONE</li>
              <li>Implement feedback system - ✅ DONE</li>
            </ul>
            <p style="margin-top: 20px;">All missions completed! 🎉</p>
          </div>
        `
      },
      resource: {
        title: "Resource Hub",
        content: `
          <h2>Resource Hub</h2>
          <p>Access all your learning resources here!</p>
          <div style="margin-top: 20px;">
            <h3>Available Resources:</h3>
            <ul style="text-align: left; padding-left: 20px;">
              <li>📚 Documentation Library</li>
              <li>🎥 Video Tutorials</li>
              <li>📝 Code Examples</li>
              <li>🔧 Development Tools</li>
            </ul>
          </div>
        `
      },
      activity: {
        title: "Activity Feed",
        content: `
          <h2>Activity Feed</h2>
          <p>Recent activities and updates:</p>
          <div style="margin-top: 20px; text-align: left;">
            <div style="padding: 10px; background: rgba(0,29,61,0.5); margin: 10px 0; border-radius: 10px;">
              <strong>Today:</strong> Website fully responsive and functional!
            </div>
            <div style="padding: 10px; background: rgba(0,29,61,0.5); margin: 10px 0; border-radius: 10px;">
              <strong>Yesterday:</strong> Games section added
            </div>
            <div style="padding: 10px; background: rgba(0,29,61,0.5); margin: 10px 0; border-radius: 10px;">
              <strong>Last Week:</strong> Feedback system implemented
            </div>
          </div>
        `
      },
      logs: {
        title: "Log System",
        content: `
          <h2>System Logs</h2>
          <p>Latest system logs and updates:</p>
          <div style="margin-top: 20px; text-align: left; font-family: monospace; background: rgba(0,0,0,0.5); padding: 15px; border-radius: 10px;">
            <div>[INFO] System initialized successfully</div>
            <div>[INFO] All features loaded</div>
            <div>[INFO] Games module active</div>
            <div>[INFO] Feedback system ready</div>
            <div>[SUCCESS] All systems operational</div>
          </div>
        `
      },
      ai: {
        title: "AI Assistant: Avaj",
        content: `
          <h2>🤖 AI Assistant: Avaj</h2>
          <p>Meet Avaj, your intelligent JPMAP AI partner!</p>
          <div style="margin-top: 20px;">
            <p><strong>Current Status:</strong> <span style="color: #00ff00;">● Online and Ready</span></p>
            <p><strong>Avaj knows EVERYTHING about:</strong></p>
            <ul style="text-align: left; padding-left: 20px;">
              <li>The entire JPMAP website structure</li>
              <li>All features and how to use them</li>
              <li>All 4 games and how to play</li>
              <li>Navigation and settings</li>
              <li>JPMAP organization details</li>
              <li>Technical specifications</li>
            </ul>
            <div style="margin-top: 20px; padding: 15px; background: rgba(0,102,255,0.2); border-radius: 10px;">
              <strong>Click the button below to chat with Avaj!</strong>
            </div>
            <button onclick="document.querySelector('[data-feature=\\'ai\\']').click(); document.getElementById('featureModal').classList.add('hidden');" style="margin-top: 15px; padding: 12px 25px; background: linear-gradient(45deg, #0066ff, #00b4d8); border: none; border-radius: 10px; color: #fff; font-weight: bold; cursor: pointer;">
              Chat with Avaj Now!
            </button>
          </div>
        `
      }
    };
    
    const content = featureContent[feature];
    if (content) {
      modalBody.innerHTML = content.content;
      featureModal.classList.remove("hidden");
    }
  });
});

// Close modal
document.querySelector(".modal-close")?.addEventListener("click", () => {
  document.getElementById("featureModal").classList.add("hidden");
});

document.getElementById("featureModal")?.addEventListener("click", (e) => {
  if (e.target.id === "featureModal") {
    document.getElementById("featureModal").classList.add("hidden");
  }
});

// Search functionality
document.getElementById("searchBar")?.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(searchTerm) ? "block" : "none";
  });
});
