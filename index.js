// VIBE CHECK MACHINE — index.js
let score = 0;
let currentIndex = 0;

const questions = [
  {
    text: "🌅 It's Saturday morning. What are you doing?",
    choices: [
      { label: "Still in bed. Obviously.", points: 0 },
      { label: "Making an elaborate breakfast.", points: 1 },
      { label: "Already at the gym.", points: 2 },
      { label: "Reorganising my bookshelf.", points: 3 },
    ],
  },
  {
    text: "📱 Your phone battery hits 10%. You...",
    choices: [
      { label: "Panic immediately.", points: 0 },
      { label: "Calmly find a charger.", points: 1 },
      { label: "Enable low power mode & carry on.", points: 2 },
      { label: "Don't notice. It dies.", points: 3 },
    ],
  },
  {
    text: "🍕 You ordered pizza but got the wrong one. You...",
    choices: [
      { label: "Eat it anyway. Food is food.", points: 0 },
      { label: "Call and complain politely.", points: 1 },
      { label: "Leave a very detailed review.", points: 2 },
      { label: "Blog about it.", points: 3 },
    ],
  },
  {
    text: "🎶 Your go-to study soundtrack?",
    choices: [
      { label: "Complete silence.", points: 0 },
      { label: "Lo-fi beats.", points: 1 },
      { label: "Full movie soundtracks.", points: 2 },
      { label: "Chaos. Anything loud.", points: 3 },
    ],
  },
  {
    text: "🌈 Pick a vibe for your ideal weekend trip:",
    choices: [
      { label: "Cozy cabin in the mountains.", points: 0 },
      { label: "Busy city with a packed itinerary.", points: 1 },
      { label: "Beach — no plans, just vibes.", points: 2 },
      { label: "Fictional universe. I need options.", points: 3 },
    ],
  },
];

function startQuiz() {
  score = 0;
  currentIndex = 0;
  switchScreen("screen-start", "screen-quiz");
  showQuestion();
}

function switchScreen(hideId, showId) {
  document.getElementById(hideId).classList.add("hidden");
  document.getElementById(showId).classList.remove("hidden");
}

function showQuestion() {
  const currentQ = questions[currentIndex];
  
  // Progress Bar
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;
  document.getElementById("progress-fill").style.width = progressPercent + "%";

  // Counter Text (Using backticks `` for template literals!)
  const qcounterEl = document.getElementById("question-counter");
  qcounterEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;

  // Question Text
  const qtext = document.getElementById("question-text");
  qtext.textContent = currentQ.text;

  // Choices
  const qchoices = document.getElementById("choices-container");
  qchoices.innerHTML = "";

  const labels = ["A", "B", "C", "D"];

  currentQ.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn"; // Fixed spelling from "choise"
    btn.innerHTML = `<span class="choice-tag">${labels[i]}</span> ${choice.label}`;
    
    btn.addEventListener("click", function() {
      selectChoice(choice.points);
    });
    
    qchoices.appendChild(btn);
  });
}

function selectChoice(points) {
  score += points;
  currentIndex++;

  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const result = computeVibe(score);
  document.getElementById("result-emoji").textContent = result.emoji;
  document.getElementById("result-title").textContent = result.title;
  document.getElementById("result-desc").textContent = result.desc;
  switchScreen("screen-quiz", "screen-result");
}

function computeVibe(totalScore) {
  if (totalScore <= 4) {
    return {
      emoji: "🛋️",
      title: "The Cozy Sloth",
      desc: "Comfort is your superpower. You know exactly what you like and you protect your peace fiercely."
    };
  } else if (totalScore <= 8) {
    return {
      emoji: "🌿",
      title: "The Balanced Sage",
      desc: "You have this rare gift of going with the flow without losing yourself. People love being around you."
    };
  } else if (totalScore <= 12) {
    return {
      emoji: "⚡",
      title: "The Chaotic Star",
      desc: "You run on spontaneity and vibes. Your energy is contagious and adventurous!"
    };
  } else {
    return {
      emoji: "🚀",
      title: "The Galaxy Brain",
      desc: "Your thoughts move faster than your words. You're always three steps ahead of the curve!"
    };
  }
}

function restart() {
  switchScreen("screen-result", "screen-start");
}