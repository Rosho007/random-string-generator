# 🔐 Random String Generator

A random string generator built with **React** and **Tailwind CSS** as part of my **Front-End Development Internship at QSkill** (Slab 1, Task 2).

## ✨ Features
- Generates a random string instantly on page load
- Choose the length (6–50 characters) with a slider
- Option to include numbers and symbols
- New string generated automatically when any setting changes
- One-click "Copy" to clipboard
- Clean, responsive design with Tailwind CSS

## ⚛️ React Hooks Used
- **useState** – stores the length, options and the generated string
- **useCallback** – memoizes the generator function so it is only re-created when the settings change
- **useEffect** – automatically generates a new string whenever the settings change

## 🛠️ Tech Stack
- React (Create React App)
- Tailwind CSS
- JavaScript

## 🚀 Run Locally
1. Install packages:
   ```bash
   npm install
   ```
2. Start the app:
   ```bash
   npm start
   ```
3. Open http://localhost:3000

## 👩‍💻 Author
Roshni Shelke