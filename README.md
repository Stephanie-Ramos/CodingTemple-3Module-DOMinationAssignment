# JavaScript Fundamentals Quiz

A simple interactive quiz application built using **HTML**, **CSS**, and **JavaScript**. This project tests basic JavaScript knowledge through multiple-choice questions and provides a final score at the end.

---

## 📁 Project Structure

```
.
├── index.html     # Main HTML structure
├── style.css      # Styling for the quiz UI
└── app.js         # Quiz logic and interactivity
```

---

## 🚀 Features

* Multiple-choice quiz questions
* Immediate feedback (correct/incorrect answers highlighted)
* Score tracking
* Final score display
* Restart quiz functionality
* Responsive and centered layout

---

## 🧩 How It Works

### 1. HTML (`index.html`)

* Defines the structure of the quiz
* Contains:

  * Quiz container (`#quiz-container`)
  * Question display (`#question`)
  * Answer options (`#options`)
  * Next button (`#next`)
  * Score container (`#score-container`)
  * Links to external CSS and JavaScript files

---

### 2. CSS (`style.css`)

* Provides styling and layout for the app
* Key features:

  * Centered quiz card using Flexbox
  * Button styling and hover effects
  * Visual feedback:

    * `.correct` → green
    * `.wrong` → red
  * `.hidden` class to toggle visibility

---

### 3. JavaScript (`app.js`)

Handles all quiz functionality:

#### Core Logic:

* Loads questions dynamically
* Handles answer selection
* Tracks score
* Moves to next question
* Displays final results

#### Key Functions:

* `loadQuestion()` → Displays current question and options
* `selectOption(index)` → Handles answer selection and feedback
* `showScore()` → Displays final score
* Event listeners for:

  * Next button
  * Restart button

---

## 📊 Quiz Data

The quiz includes predefined questions stored in an array:

```js
const quizData = [
  {
    question: "...",
    options: ["...", "..."],
    answer: 0
  }
];
```

* `question`: The question text
* `options`: Array of possible answers
* `answer`: Index of the correct option

---

## 🔄 Future Improvements

* Timer for each question
* Progress bar
* Save high scores (localStorage)
* Mobile optimization improvements
