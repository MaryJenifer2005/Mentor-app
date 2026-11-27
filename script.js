let currentActivity = "";
let detectedMood = "";

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// STEP 1: ANALYZE USER WORDS

function analyzeMood() {

  const input = document.getElementById("moodInput")
    .value.trim().toLowerCase();

  const result = document.getElementById("moodResult");

  if (input.length < 3) {
    result.textContent = "Please share a few words about how you feel. 💜";
    return;
  }

  const moods = {
    low: ["sad", "upset", "lonely", "down", "unhappy", "cry"],
    stress: ["stress", "worried", "anxious", "pressure", "overwhelmed"],
    bored: ["bored", "boring", "nothing to do"],
    tired: ["tired", "exhausted", "sleepy", "drained"],
    positive: ["happy", "excited", "joy", "peaceful", "good", "great"]
  };

  let scores = {};

  for (let mood in moods) {
    scores[mood] = moods[mood].filter(word =>
      input.includes(word)
    ).length;
  }

  detectedMood = Object.keys(scores).reduce((a, b) =>
    scores[a] >= scores[b] ? a : b
  );

  const totalMatches = scores[detectedMood];

  if (totalMatches === 0) {
    result.innerHTML =
      "Thank you for sharing! 💜<br>" +
      "I may not understand every feeling, but you can choose an activity that sounds enjoyable.";
  } else {
    const messages = {
      low: "It sounds like you might be feeling a little low. Let's find a gentle activity you enjoy. 💜",
      stress: "It sounds like you may have a lot on your mind. Let's take a refreshing break. 🌷",
      bored: "Looking for something interesting? Let's explore! 🎮",
      tired: "Maybe a peaceful little break would feel nice. ☁️",
      positive: "Wonderful! Let's celebrate your positive energy! 🌈"
    };

    result.innerHTML = messages[detectedMood];
  }

  setTimeout(() => showScreen("activities"), 1800);
}

// STEP 2: OPEN ACTIVITY

const activities = {
  game: {
    emoji: "🎮",
    title: "Mini Game Room",
    description: "Let's play a little game!",
    content: `
      <h3>✨ Click the magic star!</h3>
      <p>Click the star 10 times and complete your challenge.</p>
      <br>
      <h2 id="gameScore">0 / 10</h2>
      <br>
      <button class="primary-btn" onclick="playGame()">⭐ Click Me!</button>
    `
  },

  drawing: {
    emoji: "🎨",
    title: "Creative Drawing Room",
    description: "Create something beautiful!",
    content: `
      <p>Draw anything you like on your canvas.</p>
      <br>
      <canvas id="drawingCanvas" width="500" height="250"
        style="background:white;max-width:100%;border-radius:15px;touch-action:none;cursor:crosshair">
      </canvas>
      <br><br>
      <label>Choose your color:</label>
      <input type="color" id="drawColor" value="#9b59b6">
      <button class="secondary-btn" onclick="clearDrawing()">Clear Drawing</button>
    `
  },

  cute: {
    emoji: "🐻",
    title: "Cute Video Room",
    description: "Explore adorable animal moments!",
    content: `
      <h3>🐼 A little cuteness break!</h3>
      <p>Discover cute animal videos.</p>
      <br>
      <a href="https://www.youtube.com/results?search_query=cute+animal+videos"
        target="_blank" style="color:#ffd0ec">
        Explore Cute Videos ▶
      </a>
    `
  },

  nature: {
    emoji: "🌳",
    title: "Nature Escape",
    description: "Take a little virtual nature break.",
    content: `
      <h3>🌊 Welcome to Nature Escape</h3>
      <p>Discover waterfalls, forests, rain and beautiful landscapes.</p>
      <br>
      <a href="https://www.youtube.com/results?search_query=beautiful+nature+relaxing+videos"
        target="_blank" style="color:#b8f5d5">
        Explore Nature Videos ▶
      </a>
    `
  },

  food: {
    emoji: "🍓",
    title: "Food Corner",
    description: "Explore delicious food creations!",
    content: `
      <h3>🍰 Welcome to Food Corner</h3>
      <p>Explore creative recipes and food videos.</p>
      <br>
      <a href="https://www.youtube.com/results?search_query=creative+food+videos"
        target="_blank" style="color:#ffd0ec">
        Explore Food Videos ▶
      </a>
    `
  },

  funny: {
    emoji: "😂",
    title: "Funny Moments",
    description: "Enjoy something amusing!",
    content: `
      <h3>😄 Time for a little fun!</h3>
      <p>Discover funny animal moments and family-friendly comedy.</p>
      <br>
      <a href="https://www.youtube.com/results?search_query=funny+family+friendly+videos"
        target="_blank" style="color:#ffd0ec">
        Explore Funny Videos ▶
      </a>
    `
  }
};

function openActivity(type) {

  const keys = Object.keys(activities);

  if (type === "surprise") {
    type = keys[Math.floor(Math.random() * keys.length)];
  }

  currentActivity = type;

  const activity = activities[type];

  document.getElementById("activityEmoji").textContent =
    activity.emoji;

  document.getElementById("activityTitle").textContent =
    activity.title;

  document.getElementById("activityDescription").textContent =
    activity.description;

  document.getElementById("activityContent").innerHTML =
    activity.content;

  gameScore = 0;

  showScreen("activity");

  if (type === "drawing") {
    setTimeout(setupDrawing, 100);
  }
}

// MINI GAME - MEMORY MATCH

let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let lockBoard = false;

function startMemoryGame() {

  const emojis = ["🐱", "🌸", "🦋", "🍓", "🌈", "🐼"];

  memoryCards = [...emojis, ...emojis]
    .sort(() => Math.random() - 0.5);

  flippedCards = [];
  matchedPairs = 0;
  lockBoard = false;

  renderMemoryGame();
}

function renderMemoryGame() {

  const content = document.getElementById("activityContent");

  content.innerHTML = `
    <h3>🌟 Memory Match</h3>
    <p>Find the matching emoji pairs!</p>
    <p id="memoryStatus">Matched pairs: ${matchedPairs}/6</p>

    <div class="memory-grid">
      ${memoryCards.map((emoji, index) => `
        <button class="memory-card"
          data-index="${index}"
          onclick="flipMemoryCard(${index})">
          ❓
        </button>
      `).join("")}
    </div>

    <button class="secondary-btn" onclick="startMemoryGame()">
      🔄 Restart Game
    </button>
  `;
}

function flipMemoryCard(index) {

  if (lockBoard) return;

  const card = document.querySelector(
    `.memory-card[data-index="${index}"]`
  );

  if (!card || card.classList.contains("flipped") ||
      card.classList.contains("matched")) return;

  card.textContent = memoryCards[index];
  card.classList.add("flipped");

  flippedCards.push({ index, card });

  if (flippedCards.length === 2) {
    lockBoard = true;

    const [first, second] = flippedCards;

    if (memoryCards[first.index] === memoryCards[second.index]) {

      first.card.classList.add("matched");
      second.card.classList.add("matched");

      matchedPairs++;

      document.getElementById("memoryStatus").textContent =
        `Matched pairs: ${matchedPairs}/6`;

      flippedCards = [];
      lockBoard = false;

      if (matchedPairs === 6) {
        document.getElementById("memoryStatus").textContent =
          "🎉 Amazing! You matched every pair!";
      }

    } else {

      setTimeout(() => {
        first.card.textContent = "❓";
        second.card.textContent = "❓";

        first.card.classList.remove("flipped");
        second.card.classList.remove("flipped");

        flippedCards = [];
        lockBoard = false;
      }, 850);
    }
  }
}

// STEP 4: DRAWING BOARD

function setupDrawing() {

  const canvas = document.getElementById("drawingCanvas");

  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  let drawing = false;

  function position(event) {
    const rect = canvas.getBoundingClientRect();

    return {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height
    };
  }

  canvas.onpointerdown = event => {
    drawing = true;
    canvas.setPointerCapture(event.pointerId);

    const p = position(event);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };

  canvas.onpointermove = event => {

    if (!drawing) return;

    const p = position(event);

    ctx.strokeStyle =
      document.getElementById("drawColor").value;

    ctx.lineWidth = 5;
    ctx.lineCap = "round";

    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  canvas.onpointerup = () => drawing = false;
  canvas.onpointercancel = () => drawing = false;
}

function clearDrawing() {

  const canvas = document.getElementById("drawingCanvas");

  if (canvas) {
    canvas.getContext("2d").clearRect(
      0, 0, canvas.width, canvas.height
    );
  }
}

// STEP 5: FINISH ACTIVITY

function finishActivity() {
  showScreen("checkin");
}

// STEP 6: MOOD RECHECK

function completeJourney(answer) {

  if (answer === "better") {

    document.getElementById("happyMessage").textContent =
      "I'm glad you found a moment you enjoyed. Keep being kind to yourself! 💜";

    showScreen("happy");

  } else {

    const message = answer === "low"
      ? "That's okay. You don't have to feel better immediately. Let's try something different."
      : "Thank you for checking in. Would you like to explore another activity?";

    document.getElementById("activityDescription").textContent =
      message;

    showScreen("activities");
  }
}

// STEP 7: RESTART

function restartJourney() {

  document.getElementById("moodInput").value = "";
  document.getElementById("moodResult").textContent = "";

  showScreen("mood");
}