

    const quizData = [  {  
        question1: "What is the correct syntax to declare a variable in JavaScript?",    
        options1: ["let myVariable;", "let = myVariable;", "let myVariable", "myVariable let;"],   
        answer1: 0  }

    ,  {
        question2: "Which array method adds an element to the end of an array?",    
        options2: ["push()", "pop()", "shift()", "unshift()"],   
        answer2: 0  }

    ,  {
        question3: "How do you write a conditional statement in JavaScript?",    
        options3: ["if (condition) {}", "if condition {}", "if condition then {}", "if {condition}"],   
        answer3: 0  }
    ,  {
        question4: "Which loop will execute at least once even if the condition is false?",    
        options4: ["for loop", "while loop", "do...while loop", "foreach loop"],   
        answer4: 2  }
    ,  {
        question5: "How do you create an array in JavaScript?",    
        options5: ["let arr = [];", "let arr = {};", "let arr = ();", "let arr = <>;"],   
        answer5: 0  }
    ];

// Show a Question on the Page
// We’ll need a function, e.g. loadQuestion(), that:

// Gets the current question from quizData.
// Updates #question-container with the question text.
// Loops over the options and creates a button for each.


// currentQuestion.options.forEach((option, index) => {  
//     const optionButton = document.createElement('button');  
//     optionButton.textContent = option;  
//     optionButton.addEventListener('click', () => selectOption(index));  
//     optionsContainer.appendChild(optionButton);});
