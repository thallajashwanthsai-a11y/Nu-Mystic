
import os
import sqlite3


DATABASE_PATH = os.path.join(
    os.path.dirname(__file__),
    "database",
    "game_history.db"
)


def get_connection():
    os.makedirs(os.path.dirname(DATABASE_PATH), exist_ok=True)
    return sqlite3.connect(DATABASE_PATH)


def initialize_database():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS game_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            result TEXT NOT NULL,
            secret_number INTEGER NOT NULL,
            attempts_used INTEGER NOT NULL,
            played_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cursor.execute("PRAGMA table_info(game_history)")
    columns = [column[1] for column in cursor.fetchall()]

    if "difficulty" not in columns:
        cursor.execute("""
            ALTER TABLE game_history
            ADD COLUMN difficulty TEXT NOT NULL DEFAULT 'Not recorded'
        """)

    connection.commit()
    connection.close()


def save_game(result, secret_number, attempts_used, difficulty):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO game_history
        (result, secret_number, attempts_used, difficulty)
        VALUES (?, ?, ?, ?)
    """, (result, secret_number, attempts_used, difficulty))

    connection.commit()
    connection.close()


def get_game_history():
    connection = get_connection()
    connection.row_factory = sqlite3.Row
    cursor = connection.cursor()

    cursor.execute("""
        SELECT *
        FROM game_history
        ORDER BY id DESC
    """)

    games = [dict(row) for row in cursor.fetchall()]

    connection.close()
    return games


def clear_game_history():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("DELETE FROM game_history")

    connection.commit()
    connection.close()
