document.addEventListener("DOMContentLoaded", () => {

  let currentQuestionIndex = 0;
  let score = 0;

  const questionContainer = document.getElementById('question');
  const optionsContainer = document.getElementById('options');
  const nextButton = document.getElementById('next');

  const quizContainer = document.getElementById('quiz-container');
  const scoreContainer = document.getElementById('score-container');
  const scoreText = document.getElementById('score');
  const restartButton = document.getElementById('restart');

  // Data for quiz questions, options, and answers
  const quizData = [
    {
      question: "What is the correct syntax to declare a variable in JavaScript?",
      options: ["let myVariable;", "let = myVariable;", "let myVariable", "myVariable let;"],
      answer: 0
    },
    {
      question: "Which array method adds an element to the end of an array?",
      options: ["push()", "pop()", "shift()", "unshift()"],
      answer: 0
    },
    {
      question: "How do you write a conditional statement in JavaScript?",
      options: ["if (condition) {}", "if condition {}", "if condition then {}", "if {condition}"],
      answer: 0
    },
    {
      question: "Which loop executes at least once even if the condition is false?",
      options: ["for loop", "while loop", "do...while loop", "foreach loop"],
      answer: 2
    },
    {
      question: "How do you create an array in JavaScript?",
      options: ["let arr = [];", "let arr = {};", "let arr = ();", "let arr = <>;"],
      answer: 0
    }
  ];

  // Load Question
  function loadQuestion() {
    questionContainer.focus();
    nextButton.disabled = true;
    optionsContainer.innerHTML = "";

    const currentQuestion = quizData[currentQuestionIndex];
    questionContainer.textContent = currentQuestion.question;

    currentQuestion.options.forEach((option, index) => {
      const btn = document.createElement("button");
      btn.textContent = option;
      btn.classList.add("option-btn");

      btn.addEventListener("click", () => selectOption(index));

      optionsContainer.appendChild(btn);
    });
  }

  // Select Option
  function selectOption(selectedIndex) {
    const currentQuestion = quizData[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;

    const buttons = optionsContainer.querySelectorAll("button");

    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);

    // Highlight answers
    buttons.forEach((btn, index) => {
      if (index === correctIndex) {
        btn.classList.add("correct");
      } else if (index === selectedIndex) {
        btn.classList.add("wrong");
      }
    });

    // Update score
    if (selectedIndex === correctIndex) {
      score++;
    }

    // Enable Next button
    nextButton.disabled = false;
  }

  // Next Button
  nextButton.addEventListener("click", () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
      loadQuestion(); // YES branch
    } else {
      showScore(); // NO branch
    }
  });

  // Show Score
  function showScore() {
    quizContainer.classList.add("hidden");
    scoreContainer.classList.remove("hidden");

    scoreText.textContent = `${score} / ${quizData.length}`;
  }

  // Restart Quiz
  restartButton.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;

    scoreContainer.classList.add("hidden");
    quizContainer.classList.remove("hidden");

    loadQuestion();
  });

  // Start Quiz
  loadQuestion();
});

  


