const quizData = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyperlinking Text Mark Language"],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "What does JS stand for?",
        options: ["Java Style", "JavaScript", "JustScript", "JavaSyntax"],
        answer: 1
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<script>", "<css>", "<style>", "<link>"],
        answer: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "//", "/* */", "#"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;

const questionEl = document.getElementById("question");
const optionsEl = document.querySelectorAll(".option");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const scoreEl = document.getElementById("score");
const resultEl = document.getElementById("result");
const quizEl = document.getElementById("quiz");
const timeEl = document.getElementById("time");
const restartBtn = document.getElementById("restart");

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 30;
    timeEl.textContent = timeLeft;
    timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        if(timeLeft <= 0){
            nextQuestion();
        }
    }, 1000);

    const currentData = quizData[currentQuestion];
    questionEl.textContent = currentData.question;
    optionsEl.forEach((option, index) => {
        option.textContent = currentData.options[index];
        option.disabled = false;
        option.style.background = "#444";
    });
}

function selectAnswer(e) {
    const selectedIndex = [...optionsEl].indexOf(e.target);
    if(selectedIndex === quizData[currentQuestion].answer){
        score++;
        e.target.style.background = "green";
    } else {
        e.target.style.background = "red";
        optionsEl[quizData[currentQuestion].answer].style.background = "green";
    }
    optionsEl.forEach(option => option.disabled = true);
}

function nextQuestion() {
    if(currentQuestion < quizData.length - 1){
        currentQuestion++;
        loadQuestion();
    } else {
        showResult();
    }
}

function prevQuestion() {
    if(currentQuestion > 0){
        currentQuestion--;
        loadQuestion();
    }
}

function showResult() {
    clearInterval(timer);
    quizEl.classList.add("hide");
    resultEl.classList.remove("hide");
    scoreEl.textContent = `${score} / ${quizData.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    quizEl.classList.remove("hide");
    resultEl.classList.add("hide");
    loadQuestion();
}

// Event Listeners
optionsEl.forEach(option => option.addEventListener("click", selectAnswer));
nextBtn.addEventListener("click", nextQuestion);
prevBtn.addEventListener("click", prevQuestion);
restartBtn.addEventListener("click", restartQuiz);

// Initial load
loadQuestion();
