// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "ما هو الفريق الذي لعب له كسمو ؟",
    answers: [
      { text: "الكرامة السوري", correct: false },
      { text: "العهد اللبناني", correct: false },
      { text: "الهومنمن اللبناني", correct: true },
      { text: "زاروت الزاروتي", correct: false },
    ],
  },
  {
    question: "من عين كسمو مساعدا له",
    answers: [
      { text: "ابراهيم صالح", correct: false },
      { text: "وليد غنام", correct: true },
      { text: "ابراهيم مرة", correct: false },
      { text: "محمد العبد الله", correct: false },
    ],
  },
  {
    question: "كم عدد ركاب سيارة كسمو",
    answers: [
      { text: "7", correct: false },
      { text: "10", correct: false },
      { text: "8", correct: false },
      { text: "67", correct: true },
    ],
  },
  {
    question: "كم عدد المباريات التي ربحها دون التحكيم",
    answers: [
      { text: "2", correct: false },
      { text: "-1", correct: false },
      { text: "0", correct: true },
      { text: "7", correct: false },
    ],
  },
  {
    question: "لمن ينتمي كسمو",
    answers: [
      { text: "القوات المسلحة الزاروتية", correct: true },
      { text: "الأحباش", correct: false },
      { text: "القاعدة", correct: false },
      { text: "الدواعش", correct: false },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a kasmakji!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! Tl7s kasmo!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! 3njd enk 7mar!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! stupid nigger!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better ya zingi!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
