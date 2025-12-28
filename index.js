const questions = [
  {
    question: "Which language is used to make a webpage interactive?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: 2,
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyperlinks and Text Markup Language",
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Transfer Markup Language",
    ],
    answer: 1,
  },
  {
    question: "Which HTML tag is used to link JavaScript file?",
    options: ["<js>", "<javascript>", "<script>", "<link>"],
    answer: 2,
  },
  {
    question: "Which method is used to select an element by ID in JavaScript?",
    options: [
      "getElementById()",
      "querySelectorAll()",
      "getElementsByClass()",
      "selectById()",
    ],
    answer: 0,
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["<!-- -->", "/* */", "//", "#"],
    answer: 2,
  },
  {
    question: "What is the default position value of HTML elements?",
    options: ["absolute", "relative", "fixed", "static"],
    answer: 3,
  },
  {
    question: "Which CSS property controls text size?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    answer: 2,
  },
  {
    question: "Which JavaScript function is used to run code after a delay?",
    options: ["setInterval()", "setTimeout()", "delay()", "wait()"],
    answer: 1,
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Data Object Model",
      "Document Object Model",
      "Digital Output Model",
      "Display Object Model",
    ],
    answer: 1,
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string", "float"],
    answer: 0,
  },
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timer;

const start = document.getElementById("startbtn");
const container = document.querySelector(".container");
const contQuiz = document.querySelector(".quiz");
// let timer=document.getElementById("timer");
const optionsDiv = document.getElementById("options");
const ques = document.getElementById("question");

const showHideQuiz = document.querySelector(".show-quiz");
const hidestart = document.querySelector(".hide");
const result = document.querySelector(".result");
const resultshow = document.querySelector(".resultshow");
const nextques = document.getElementById("next");
const prevQues = document.getElementById("prev");
const submit = document.getElementById("subm");

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 10;

  document.getElementById("timer").innerText = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = timeLeft;
    if (timeLeft === 0) nextQuestion();
  }, 1000);

  const q = questions[currentQuestion];
  ques.innerText = q.question;

  optionsDiv.innerHTML = "";

  q.options.forEach((option, index) => {
    const opt = document.createElement("div");
    opt.innerText = `${index + 1}. ${option}`;
    opt.onclick = () => checkAnswer(index);
    optionsDiv.appendChild(opt);
  });
}

function checkAnswer(ans) {
  clearInterval(timer);
  if (ans === questions[currentQuestion].answer) {
    score++;
  }

  nextQuestion();
}

function nextQuestion() {
  clearInterval(timer);

  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  showHideQuiz.style.display = "none";
  resultshow.style.display = "block";

  result.innerHTML = `<h1>Quiz Finished</h1>
      <p>Your Score: ${score}/${questions.length} </p>
      <button id="restart">Restart</button>`;
}

nextques.addEventListener("click", () => {
  if (currentQuestion < questions.length) nextQuestion();
});

prevQues.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
});

submit.addEventListener("click", () => {
  clearInterval(timer);
  showHideQuiz.style.display = "none";
  resultshow.style.display = "block";

  result.innerHTML = `<h1>Quiz Finished</h1>
      <p>Your Score: ${score}/${questions.length} </p>
      <button id="restart">Restart</button>`;
});

resultshow.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'restart') {
    currentQuestion = 0;
    score = 0;
    clearInterval(timer);
    hidestart.style.display = "block";
    showHideQuiz.style.display = "none";
    resultshow.style.display = "none";
    document.getElementById('timer').innerText = 10;
  }
});

start.addEventListener("click", () => {
  hidestart.style.display = "none";
  showHideQuiz.style.display = "block";
  loadQuestion();
});
