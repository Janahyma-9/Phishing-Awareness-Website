
// Phishing Awareness Quiz

const questions = [
    {
        question: "1. What is phishing?",
        options: [
            "A type of computer hardware",
            "A cyber attack to steal sensitive information",
            "A programming language",
            "A search engine"
        ],
        answer: 1
    },

    {
        question: "2. What should you do with a suspicious email link?",
        options: [
            "Click it immediately",
            "Share it with friends",
            "Avoid clicking and verify the sender",
            "Enter your password"
        ],
        answer: 2
    },

    {
        question: "3. What is Smishing?",
        options: [
            "Phishing through SMS messages",
            "Phishing through phone calls",
            "A computer virus",
            "A secure website"
        ],
        answer: 0
    },

    {
        question: "4. Which information should never be shared with strangers?",
        options: [
            "Public news",
            "Your favourite colour",
            "Passwords and OTPs",
            "Weather information"
        ],
        answer: 2
    },

    {
        question: "5. What is the safest way to visit your bank website?",
        options: [
            "Click an unknown SMS link",
            "Use the official website address",
            "Open random advertisements",
            "Trust every email"
        ],
        answer: 1
    }
];


// Quiz Variables

let currentQuestion = 0;
let score = 0;


// HTML Elements

const quizContainer = document.getElementById("quiz-container");
const startButton = document.getElementById("start-quiz");


// Start Quiz

startButton.addEventListener("click", function () {

    currentQuestion = 0;
    score = 0;

    showQuestion();

});


// Display Question

function showQuestion() {

    const q = questions[currentQuestion];

    quizContainer.innerHTML = `
        <h3>${q.question}</h3>

        <div class="quiz-options">

            ${q.options.map((option, index) => `
                <button class="option-btn" data-index="${index}">
                    ${option}
                </button>
            `).join("")}

        </div>

        <p id="feedback"></p>

        <p>Question ${currentQuestion + 1} of ${questions.length}</p>
    `;

    const optionButtons = document.querySelectorAll(".option-btn");

    optionButtons.forEach(button => {

        button.addEventListener("click", function () {

            checkAnswer(Number(this.dataset.index));

        });

    });

}


// Check Answer

function checkAnswer(selectedAnswer) {

    const correctAnswer = questions[currentQuestion].answer;

    const feedback = document.getElementById("feedback");

    const optionButtons = document.querySelectorAll(".option-btn");

    optionButtons.forEach(button => {
        button.disabled = true;
    });

    if (selectedAnswer === correctAnswer) {

        score++;

        feedback.textContent = "Correct! Well done.";

        feedback.style.color = "#22c55e";

    } else {

        feedback.textContent =
            "Incorrect! Correct answer: " +
            questions[currentQuestion].options[correctAnswer];

        feedback.style.color = "#f87171";

    }

    const nextButton = document.createElement("button");

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "View Result"
            : "Next Question";

    nextButton.className = "btn";

    nextButton.style.marginTop = "20px";

    quizContainer.appendChild(nextButton);

    nextButton.addEventListener("click", function () {

        currentQuestion++;

        if (currentQuestion < questions.length) {

            showQuestion();

        } else {

            showResult();

        }

    });

}


// Display Final Result

function showResult() {

    const percentage = (score / questions.length) * 100;

    let message = "";

    if (percentage === 100) {

        message = "Excellent! You are a Phishing Awareness Champion.";

    } else if (percentage >= 60) {

        message = "Good job! Keep learning and stay alert.";

    } else {

        message = "Keep practicing. Learn how to identify phishing attacks.";

    }

    quizContainer.innerHTML = `
        <h2>Quiz Completed!</h2>

        <h3>Your Score: ${score} / ${questions.length}</h3>

        <h3>Percentage: ${percentage}%</h3>

        <p>${message}</p>

        <button class="btn" onclick="restartQuiz()">
            Try Again
        </button>
    `;

}


// Restart Quiz

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    showQuestion();

}
