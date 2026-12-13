
import webbrowser
from threading import Timer

from flask import Flask, render_template, request, jsonify, session
from game_logic import start_new_game, check_guess
from database import (
    initialize_database,
    save_game,
    get_game_history,
    clear_game_history
)

import os
import secrets

app = Flask(__name__)

app.secret_key = os.environ.get(
    "SECRET_KEY",
    secrets.token_hex(32)
)

# Initialize database
initialize_database()


@app.route("/")
def home():
    return render_template("index.html")


# Display game history
@app.route("/history")
def history():
    games = get_game_history()
    return jsonify(games)


# Clear all game history
@app.route("/clear-history", methods=["POST"])
def clear_history():
    clear_game_history()

    return jsonify({
        "message": "Game history cleared successfully!",
        "status": "success"
    })


# Start a new game with selected difficulty
@app.route("/new-game", methods=["POST"])
def new_game():
    data = request.get_json(silent=True) or {}

    difficulty = data.get("difficulty", "medium")

    game = start_new_game(difficulty)

    session["game"] = game
    session["game_saved"] = False

    return jsonify({
        "message": "A new mystery has begun!",
        "status": "playing",
        "difficulty": game["difficulty"],
        "min_number": game["min_number"],
        "max_number": game["max_number"],
        "attempts_remaining": game["attempts_remaining"],
        "max_attempts": game["max_attempts"]
    })


# Check the player's guess
@app.route("/guess", methods=["POST"])
def guess():
    game = session.get("game")

    if game is None:
        return jsonify({
            "message": "Please start a new game first.",
            "status": "not_started"
        }), 400

    data = request.get_json(silent=True) or {}

    try:
        guess_number = int(data.get("guess"))
    except (ValueError, TypeError):
        return jsonify({
            "message": "Please enter a valid whole number.",
            "status": "invalid"
        }), 400

    result = check_guess(game, guess_number)
    session["game"] = game

    if (
        result["status"] in ("won", "lost")
        and not session.get("game_saved")
    ):
        attempts_used = (
            game["max_attempts"] - game["attempts_remaining"]
        )

        save_game(
            result["status"],
            game["secret_number"],
            attempts_used,
            game["difficulty"]
        )

        session["game_saved"] = True

    return jsonify(result)


# Run application and open browser automatically
if __name__ == "__main__":
    Timer(
        1.5,
        lambda: webbrowser.open_new("http://127.0.0.1:5000")
    ).start()

    app.run(debug=False, use_reloader=False)
