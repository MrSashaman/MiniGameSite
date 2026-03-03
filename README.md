# 🎮 Mini Browser Games

A collection of simple browser-based mini-games built with **HTML, CSS, and Vanilla JavaScript**.
This project focuses on learning core programming logic, DOM manipulation, and basic game state management.

---

## 📑 Table of Contents

* [Overview](#overview)
* [Games](#games)
* [Features](#features)
* [Tech Stack](#tech-stack)
* [Game Mechanics](#game-mechanics)
* [Project Structure](#project-structure)
* [Installation](#installation)
* [Roadmap](#roadmap)

---

## 📌 Overview

This repository contains small interactive games designed to practice:

* Conditional logic (`if / else`)
* State management
* Random number generation
* DOM updates without page reload
* Basic UI interaction

The interface uses a retro **8-bit black & white style** inspired by classic terminal and console aesthetics.

---

## 🎯 Games

### 🖱 Clicker Game

A progressive click-based mini-game.

**Mechanics:**

* Score increases on click
* Level progression system
* Win condition
* Game over state control

---

### ⚔ Computer Duel

A number-based duel against the computer.

**Mechanics:**

* Random number generation (1–10)
* Player input validation
* Health system
* Win / Lose conditions
* Game state tracking

---

## ✨ Features

* Retro 8-bit UI
* Clean conditional logic
* Persistent game state during session
* Health-based gameplay system
* Level progression system
* Win and game-over handling

---

## 🛠 Tech Stack

* **HTML5**
* **CSS3**
* **JavaScript (ES6)**
* No external libraries
* No frameworks

---

## 🧠 Game Mechanics

### State Management

Games use boolean flags (e.g., `gameOver`) to prevent invalid actions after completion.

### Randomization

Random values are generated using:

```
Math.floor(Math.random() * (max - min + 1)) + min;
```

### Conditional Ranges

Level progression and health logic are handled using structured `if / else if` conditions.

---

## 📂 Project Structure

```
/index.html
/style.css
/clicker.js
/duel.html
/duel.js
```

Each game operates independently and is controlled by its respective JavaScript file.

---

## 🚀 Installation

1. Clone the repository
2. Open `index.html` in your browser
3. Navigate between games
4. Play

No dependencies required.

---

## 🗺 Roadmap

* [ ] Add restart system without page reload
* [ ] Replace alerts with UI-based feedback
* [ ] Add timer-based game mode
* [ ] Improve visual feedback animations
* [ ] Add sound effects
* [ ] Add score tracking system

---

## 📄 License

This project is open for learning and experimentation purposes.
