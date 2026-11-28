# JavaScript Fundamentals Quiz

An interactive quiz application built using **HTML5, CSS3, and JavaScript**. This project tests foundational JavaScript knowledge through multiple-choice questions, provides immediate feedback, tracks scores, and displays final results.

**[🚀 Live Demo – JavaScript Fundamentals Quiz](https://stephanie-ramos.github.io/CodingTemple-3Module-DOMinationAssignment/)**

---

## 📸 Project Preview
![JavaScript Fundamentals Quiz Preview](/images/quiz-preview.png)

## 📁 Project Structure

```text
.
├── index.html     # Main HTML structure
├── style.css      # Styling and responsive layout
└── app.js         # Quiz logic and interactivity
```

## 🚀 Features

- Multiple-choice JavaScript quiz questions
- Dynamically generated answer options
- Immediate visual feedback for correct and incorrect answers
- Automatic score tracking
- Final score display
- Restart quiz functionality
- Responsive and centered user interface

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure and content |
| CSS3 | Styling, layout, and visual feedback |
| JavaScript (ES6+) | Quiz logic, DOM manipulation, and event handling |

## 🧩 How It Works

### 1. HTML (`index.html`)

Defines the structure of the application, including:

- Quiz container (`#quiz-container`)
- Question display (`#question`)
- Answer options (`#options`)
- Next question button (`#next`)
- Score container (`#score-container`)
- Restart button (`#restart`)

### 2. CSS (`style.css`)

Controls the application's appearance and layout.

Key styling features include:

- Flexbox layout for centering the quiz
- Button styling and hover effects
- `.correct` class for green answer feedback
- `.wrong` class for red answer feedback
- `.hidden` class for toggling element visibility
- Responsive layout adjustments

### 3. JavaScript (`app.js`)

Manages the application's functionality and user interactions.

**Core functionality:**
- Dynamically loads quiz questions and answer options
- Handles answer selection and validation
- Provides immediate visual feedback
- Tracks the user's score
- Advances through the questions
- Displays final results
- Resets the quiz for another attempt

**Key functions:**

| Function | Description |
|---|---|
| `loadQuestion()` | Displays the current question and answer options |
| `selectOption(index)` | Evaluates the selected answer and updates feedback |
| `showScore()` | Displays the user's final score |

Event listeners handle the Next Question and Restart buttons.

## 📊 Quiz Data Structure

Quiz questions are stored in a JavaScript array of objects:

```javascript
const quizData = [
  {
    question: "Example JavaScript question?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    answer: 0
  }
];
```

Each question object contains:

- `question`: The question displayed to the user.
- `options`: An array containing multiple-choice answers.
- `answer`: The zero-based index of the correct answer.

## ⚙️ Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd YOUR_PROJECT_DIRECTORY
   ```

3. Open `index.html` in your browser.

No additional dependencies or API keys are required.

## 🌐 Deployment

This project is deployed using **GitHub Pages**, making the quiz accessible through a public live website.

**Live Application:**  
https://stephanie-ramos.github.io/CodingTemple-3Module-DOMinationAssignment/

## 🔮 Future Improvements

- Integrate an external API to dynamically retrieve quiz questions.
- Add a timer for each question.
- Implement a quiz progress bar.
- Save high scores using `localStorage`.
- Expand the question bank with additional JavaScript topics.
- Improve mobile accessibility and keyboard navigation.
