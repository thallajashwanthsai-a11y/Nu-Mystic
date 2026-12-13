
# 🌙 Nu-Mystic — Guess the Unknown Number

**Guess the Unknown Number. Challenge your intelligence. Discover the unknown.**

Nu-Mystic is an interactive number guessing game developed using Python and Flask. Players select a difficulty level, use logical thinking to discover a randomly generated secret number, and track their previous game results.

## ✨ Features

- Four difficulty levels: Easy, Medium, Hard and Expert.
- Random secret number generation.
- Limited attempts based on difficulty.
- Instant feedback for every guess.
- Win and lose game outcomes.
- Option to retry or choose another difficulty.
- SQLite database for persistent game history.
- Displays difficulty level in game history.
- Clear History option with confirmation.
- Responsive and visually distinctive user interface.

## 🎮 Difficulty Levels

| Level | Number Range | Attempts |
|---|---:|---:|
| Easy | 1–50 | 6 |
| Medium | 1–100 | 7 |
| Hard | 1–500 | 9 |
| Expert | 1–1000 | 10 |

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Game logic and backend |
| Flask | Web application framework |
| HTML | Website structure |
| CSS | Website styling |
| JavaScript | Interactive frontend |
| SQLite | Game history database |

## 📁 Project Structure

```text
Nu-Mystic/
│
├── app.py
├── game_logic.py
├── database.py
├── requirements.txt
│
├── database/
│   └── game_history.db
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/thallajashwanthsai-a11y/Nu-Mystic.git
```

### 2. Open the project folder

```bash
cd Nu-Mystic
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the virtual environment

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the application

```bash
python app.py
```

The application opens in your browser at:

```text
http://127.0.0.1:5000
```

## 🧠 Game Workflow

1. Open Nu-Mystic.
2. Select a difficulty level.
3. Start the game.
4. Enter a number within the displayed range.
5. Use the higher/lower hints to improve your next guess.
6. Discover the secret number before attempts run out.
7. View your previous game records.

## 🗄️ Database

Nu-Mystic uses SQLite to store completed game records, including:

- Game result
- Secret number
- Attempts used
- Difficulty level
- Date and time played

Players can view their history or clear saved records using the Clear History feature.

## 🎯 Project Objective

The objective of Nu-Mystic is to develop an interactive web-based number guessing game while applying Python programming, backend development, frontend technologies, database integration and user interface design.

## 👨‍💻 Author

Developed as part of a Python Development Internship.

---

**Nu-Mystic — Guess the Unknown Number.**

---

## Screenshots

### Welcome Screen
![Nu-Mystic Welcome Screen](screenshots/welcome-screen.png)

### Gameplay Screen
![Nu-Mystic Gameplay Screen](screenshots/gameplay-screen.png)

### Game History
![Nu-Mystic Game History](screenshots/game-history.png)
