# Precision Age Calculator 🎂

A sleek, responsive web utility that determines a user's exact age in years based on their birth date. This project demonstrates clean DOM manipulation, date-based arithmetic logic, and optimized user interaction through keyboard shortcuts.

## 🚀 Live Demo
[View Live Site](https://daniel-chijioke.github.io/Age-Calculator/)

## ✨ Key Features
* **Accurate Age Logic:** Implements specialized conditional logic to account for whether a user's birthday has already occurred in the current calendar year.
* **Intelligent Edge-Case Handling:** Includes a validation check that identifies if a selected birth date is in the future, providing an appropriate user-friendly message.
* **Keyboard-Optimized UX:** Features a "keydown" event listener that allows users to trigger calculations instantly by pressing the `Enter` key.
* **Automatic State Management:** The interface automatically resets the input field after each calculation and clears previous results when a new date is selected to ensure a clean workflow.
* **Modern Aesthetic:** Styled with a high-contrast linear gradient background and a glassmorphism-inspired container for a professional look.

## 🛠️ Technologies Used
* **HTML5:** Semantic structure for date inputs, buttons, and output displays.
* **CSS3:** Custom styling featuring Flexbox for perfect centering, box-shadows for depth, and responsive containers.
* **JavaScript (ES6):** Core logic utilizing the `Date()` object, string slicing, and event-driven programming.

## 📂 Project Structure
* `index.html` - The structural entry point of the application.
* `/styles/style.css` - Custom UI aesthetics and layout rules.
* `/scripts/script.js` - Functional logic for date processing and interaction handling.
* `favicon.png` - Branded browser icon for a finished, professional appearance.

## 🧠 Technical Insight
In this project, I focused on the difference between string-based input values and numerical date processing. By utilizing `.slice()` to isolate year, month, and day components, the application performs reliable arithmetic comparisons against the current system time to provide instant results.
