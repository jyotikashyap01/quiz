let questions = [
  {
    question: "Which HTML tag is used to link JavaScript?",
    options: ["<js>", "<script>", "<javascript>"],
    correctAnswer: 1
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-color", "text-color", "color"],
    correctAnswer: 2
  },
  {
    question: "Which keyword declares a variable in JavaScript?",
    options: ["int", "var", "define"],
    correctAnswer: 1
  },
  {
    question: "Which symbol is used for single-line comments?",
    options: ["<!-- -->", "//", "/* */"],
    correctAnswer: 1
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()"],
    correctAnswer: 0
  },
  {
    question: "Which function prints output in console?",
    options: ["print()", "log()", "console.log()"],
    correctAnswer: 2
  }
];

// 🔀 Randomize questions
questions.sort(() => Math.random() - 0.5);

let currentIndex = 0;
let timeLeft = 10;
let timer;
let userAnswers = [];

// Elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

document.getElementById("nextBtn").onclick = nextQuestion;
document.getElementById("prevBtn").onclick = prevQuestion;

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 10;
  startTimer();

  let q = questions[currentIndex];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((option, index) => {
    let btn = document.createElement("button");
    btn.textContent = option;

    if (userAnswers[currentIndex] === index) {
      btn.classList.add("selected");
    }

    btn.onclick = () => selectAnswer(index);
    optionsEl.appendChild(btn);
  });

  updateProgress();
}

function selectAnswer(index) {
  userAnswers[currentIndex] = index;
  loadQuestion();
}

function startTimer() {
  timerEl.textContent = `⏱ ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `⏱ ${timeLeft}s`;

    if (timeLeft === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function nextQuestion() {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    loadQuestion();
  } else {
    showResult();
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    loadQuestion();
  }
}

function updateProgress() {
  let percent = ((currentIndex + 1) / questions.length) * 100;
  progressBar.style.width = percent + "%";
  progressText.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
}

function showResult() {
  clearInterval(timer);

  let score = userAnswers.reduce((total, answer, index) => {
    return answer === questions[index].correctAnswer ? total + 1 : total;
  }, 0);

  let highScore = localStorage.getItem("highScore") || 0;
  if (score > highScore) {
    localStorage.setItem("highScore", score);
    highScore = score;
  }

  document.querySelector(".quiz-box").classList.add("hidden");
  document.querySelector(".result-box").classList.remove("hidden");

  document.getElementById("finalScore").textContent =
    `Your Score: ${score} / ${questions.length}`;
  document.getElementById("highScore").textContent =
    `High Score: ${highScore}`;
}

// Start quiz
loadQuestion();