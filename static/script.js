
const welcomeScreen = document.getElementById("welcomeScreen");
const gameScreen = document.getElementById("gameScreen");

const difficultyButtons = document.querySelectorAll(".difficulty-button");
const difficultyMessage = document.getElementById("difficultyMessage");
const startGameButton = document.getElementById("startGameButton");

const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const playAgainButton = document.getElementById("playAgainButton");
const homeButton = document.getElementById("homeButton");

const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");

const gameLevel = document.getElementById("gameLevel");
const gameRange = document.getElementById("gameRange");

const historyButton = document.getElementById("historyButton");
const clearHistoryButton = document.getElementById("clearHistoryButton");
const historyContainer = document.getElementById("historyContainer");

const difficultySettings = {
    easy: { name: "EASY" },
    medium: { name: "MEDIUM" },
    hard: { name: "HARD" },
    expert: { name: "EXPERT" }
};

let selectedDifficulty = "medium";


// Select difficulty
difficultyButtons.forEach((button) => {

    button.addEventListener("click", function () {

        selectedDifficulty = this.dataset.level;

        difficultyButtons.forEach((item) => {
            item.classList.remove("selected");
        });

        this.classList.add("selected");

        difficultyMessage.textContent =
            `${difficultySettings[selectedDifficulty].name} difficulty selected.`;

    });

});


// Show welcome screen
function showWelcomeScreen() {

    gameScreen.style.display = "none";
    welcomeScreen.style.display = "block";

    guessInput.value = "";
    guessInput.disabled = false;

    historyContainer.style.display = "none";
    historyButton.textContent = "VIEW GAME HISTORY";

    playAgainButton.style.display = "none";
    guessButton.style.display = "block";

}


// Start a new game
async function startGame() {

    startGameButton.disabled = true;
    playAgainButton.disabled = true;

    try {

        const response = await fetch("/new-game", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                difficulty: selectedDifficulty
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error("Unable to start game");
        }

        welcomeScreen.style.display = "none";
        gameScreen.style.display = "block";

        gameLevel.textContent =
            `DIFFICULTY: ${data.difficulty.toUpperCase()}`;

        gameRange.textContent =
            `Find the mystery number between ${data.min_number} and ${data.max_number}.`;

        guessInput.min = data.min_number;
        guessInput.max = data.max_number;
        guessInput.value = "";
        guessInput.disabled = false;

        message.textContent = data.message;

        attemptsDisplay.textContent =
            `Attempts remaining: ${data.attempts_remaining}`;

        guessButton.disabled = false;
        guessButton.style.display = "block";

        playAgainButton.style.display = "none";

        historyContainer.style.display = "none";
        historyButton.textContent = "VIEW GAME HISTORY";

        guessInput.focus();

    } catch (error) {

        message.textContent =
            "Unable to start the game. Please try again.";

    } finally {

        startGameButton.disabled = false;
        playAgainButton.disabled = false;

    }

}


// Submit a guess
async function submitGuess() {

    const guess = guessInput.value.trim();

    if (guess === "") {
        message.textContent = "Please enter a number!";
        return;
    }

    guessButton.disabled = true;

    try {

        const response = await fetch("/guess", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                guess: guess
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Guess failed");
        }

        message.textContent = data.message;

        if (data.attempts_remaining !== undefined) {

            attemptsDisplay.textContent =
                `Attempts remaining: ${data.attempts_remaining}`;

        }

        // Game completed
        if (data.status === "won" || data.status === "lost") {

            guessInput.disabled = true;
            guessButton.style.display = "none";

            if (data.status === "won") {

                playAgainButton.textContent = "CHOOSE NEXT LEVEL";
                playAgainButton.onclick = showWelcomeScreen;

            } else {

                playAgainButton.textContent = "TRY AGAIN";
                playAgainButton.onclick = startGame;

            }

            playAgainButton.style.display = "block";

            if (historyContainer.style.display === "block") {
                loadHistory();
            }

        }

        guessInput.value = "";

    } catch (error) {

        message.textContent =
            error.message || "Something went wrong. Try again.";

    }

    if (!guessInput.disabled) {

        guessButton.disabled = false;
        guessInput.focus();

    }

}


// Load game history
async function loadHistory() {

    historyContainer.textContent = "Loading game history...";

    try {

        const response = await fetch("/history");

        if (!response.ok) {
            throw new Error("Unable to load history");
        }

        const games = await response.json();

        historyContainer.replaceChildren();

        const heading = document.createElement("h3");
        heading.textContent = "Your Game History";

        historyContainer.appendChild(heading);

        if (games.length === 0) {

            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "No games played yet.";

            historyContainer.appendChild(emptyMessage);
            return;

        }

        games.forEach((game) => {

            const gameCard = document.createElement("div");
            gameCard.className = "history-card";

            const result = document.createElement("p");
            result.textContent =
                `Result: ${game.result.toUpperCase()}`;

            const difficulty = document.createElement("p");
            const level = game.difficulty || "Not recorded";

            difficulty.textContent =
                `Difficulty: ${level.toUpperCase()}`;

            const number = document.createElement("p");
            number.textContent =
                `Secret number: ${game.secret_number}`;

            const attempts = document.createElement("p");
            attempts.textContent =
                `Attempts used: ${game.attempts_used}`;

            const date = document.createElement("p");
            date.textContent =
                `Played at: ${game.played_at}`;

            gameCard.append(
                result,
                difficulty,
                number,
                attempts,
                date
            );

            historyContainer.appendChild(gameCard);

        });

    } catch (error) {

        historyContainer.textContent =
            "Unable to load game history. Please try again.";

    }

}


// Clear all game history
clearHistoryButton.addEventListener("click", async function () {

    const confirmed = confirm(
        "Are you sure you want to clear all game history?"
    );

    if (!confirmed) {
        return;
    }

    clearHistoryButton.disabled = true;

    try {

        const response = await fetch("/clear-history", {
            method: "POST"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to clear history.");
        }

        if (historyContainer.style.display === "block") {
            await loadHistory();
        }

        alert("Game history cleared successfully!");

    } catch (error) {

        alert(error.message || "Something went wrong.");

    } finally {

        clearHistoryButton.disabled = false;

    }

});


// Button events
startGameButton.addEventListener("click", startGame);

homeButton.addEventListener("click", showWelcomeScreen);

guessButton.addEventListener("click", submitGuess);


// Show and hide history
historyButton.addEventListener("click", function () {

    const isHidden =
        historyContainer.style.display === "none";

    if (isHidden) {

        historyContainer.style.display = "block";
        historyButton.textContent = "HIDE GAME HISTORY";

        loadHistory();

    } else {

        historyContainer.style.display = "none";
        historyButton.textContent = "VIEW GAME HISTORY";

    }

});


// Enter key submits guess
guessInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter" && !guessButton.disabled) {
        submitGuess();
    }

});
