
import random
import math


# Difficulty settings
DIFFICULTY_LEVELS = {
    "easy": {
        "min_number": 1,
        "max_number": 50,
        "attempts": 6
    },
    "medium": {
        "min_number": 1,
        "max_number": 100,
        "attempts": 7
    },
    "hard": {
        "min_number": 1,
        "max_number": 500,
        "attempts": 9
    },
    "expert": {
        "min_number": 1,
        "max_number": 1000,
        "attempts": 10
    }
}


def start_new_game(difficulty="medium"):
    """Generate a new game based on selected difficulty."""

    if difficulty not in DIFFICULTY_LEVELS:
        difficulty = "medium"

    settings = DIFFICULTY_LEVELS[difficulty]

    return {
        "secret_number": random.randint(
            settings["min_number"],
            settings["max_number"]
        ),
        "min_number": settings["min_number"],
        "max_number": settings["max_number"],
        "attempts_remaining": settings["attempts"],
        "max_attempts": settings["attempts"],
        "difficulty": difficulty,
        "game_over": False
    }


def check_guess(game, guess):
    """Check the player's guess."""

    if game["game_over"]:
        return {
            "message": "Game is already over. Start a new game!",
            "status": "over",
            "attempts_remaining": game["attempts_remaining"]
        }

    if (
        not isinstance(guess, int)
        or not game["min_number"] <= guess <= game["max_number"]
    ):
        return {
            "message": (
                f"Enter a number between "
                f"{game['min_number']} and {game['max_number']}."
            ),
            "status": "invalid",
            "attempts_remaining": game["attempts_remaining"]
        }

    game["attempts_remaining"] -= 1

    if guess == game["secret_number"]:
        game["game_over"] = True
        message = "Congratulations! You discovered the mystery!"
        status = "won"

    elif game["attempts_remaining"] == 0:
        game["game_over"] = True
        message = (
            f"Game over! The secret number was "
            f"{game['secret_number']}."
        )
        status = "lost"

    elif guess < game["secret_number"]:
        message = "Too low! Try a higher number."
        status = "playing"

    else:
        message = "Too high! Try a lower number."
        status = "playing"

    return {
        "message": message,
        "status": status,
        "attempts_remaining": game["attempts_remaining"]
    }
