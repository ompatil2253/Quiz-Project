const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Makeup Language", "Hyper Text Markup Language", "High Text Marking Language", "Hyperlinks Text Markup Level"],
    answer: 1
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Python", "Java"],
    answer: 1
  },
  {
    question: "Which language runs in the browser?",
    options: ["Java", "C++", "Python", "JavaScript"],
    answer: 3
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const questionEl = document.getElementById("question");
  const buttons = document.querySelectorAll(".btn");

  questionEl.innerText = questions[currentQuestion].question;

  buttons.forEach((btn, index) => {
    btn.innerText = questions[currentQuestion].options[index];
    btn.style.background = "#142850";
    btn.disabled = false;
  });

  document.getElementById("next-btn").style.display = "none";
}

function selectOption(selected) {
  const buttons = document.querySelectorAll(".btn");
  buttons.forEach(btn => btn.disabled = true);

  if (selected === questions[currentQuestion].answer) {
    score++;
    buttons[selected].style.background = "green";
  } else {
    buttons[selected].style.background = "red";
    buttons[questions[currentQuestion].answer].style.background = "green";
  }

  document.getElementById("next-btn").style.display = "block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz-box").classList.add("hidden");
  document.getElementById("result-box").classList.remove("hidden");

  document.getElementById("score").innerText = `${score} / ${questions.length}`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  document.getElementById("quiz-box").classList.remove("hidden");
  document.getElementById("result-box").classList.add("hidden");

  loadQuestion();
}

loadQuestion();
