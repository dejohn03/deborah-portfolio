
from flask import Flask, render_template, request, jsonify
import sqlite3
from pathlib import Path

# Create Flask application
BASE_DIR = Path(__file__).resolve().parent.parent

app = Flask(
    __name__,
    template_folder=str(BASE_DIR / "templates"),
    static_folder=str(BASE_DIR / "static")
)

# Database location
DATABASE = Path(__file__).resolve().parent / "messages.db"


# ==================================
# DATABASE CONNECTION
# ==================================

def get_db_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


# ==================================
# CREATE DATABASE TABLE
# ==================================

def create_database():
    connection = get_db_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    connection.commit()
    connection.close()


# ==================================
# HOME ROUTE
# ==================================

@app.route("/")
def home():
    return render_template("index.html")


# ==================================
# ABOUT ROUTE
# ==================================

@app.route("/about")
def about():
    return jsonify({
        "message": "I am Deborah, an aspiring AI Engineer and Python Developer."
    })


# ==================================
# PROJECTS ROUTE
# ==================================

@app.route("/projects")
def projects():
    project_list = [
        {
            "name": "Stillword Bible App",
            "description": "A Bible reading application built with Flask."
        },
        {
            "name": "CampusFlow",
            "description": "A Python CLI helpdesk application."
        },
        {
            "name": "Mystery Island",
            "description": "A Python adventure game."
        },
        {
            "name": "Ojay Cuisine",
            "description": "A Nigerian food e-commerce project."
        }
    ]

    return jsonify(project_list)


# ==================================
# CONTACT ROUTE
# ==================================

@app.route("/api/contact", methods=["POST"])
def contact():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "error": "Please send valid JSON data."
        }), 400

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    message = data.get("message", "").strip()

    if not name or not email or not message:
        return jsonify({
            "error": "All fields are required."
        }), 400

    if len(name) > 100 or len(email) > 254 or len(message) > 5000:
        return jsonify({
            "error": "One or more fields are too long."
        }), 400

    if "@" not in email or "." not in email.split("@")[-1]:
        return jsonify({
            "error": "Please enter a valid email address."
        }), 400

    connection = get_db_connection()

    connection.execute(
        """
        INSERT INTO messages (name, email, message)
        VALUES (?, ?, ?)
        """,
        (name, email, message)
    )

    connection.commit()
    connection.close()

    return jsonify({
        "success": True,
        "message": "Your message has been received successfully!"
    }), 201


# ==================================
# HEALTH CHECK ROUTE
# ==================================

@app.route("/health")
def health():
    return jsonify({
        "status": "online",
        "application": "Deborah's Portfolio Backend"
    })


# ==================================
# START APPLICATION
# ==================================

if __name__ == "__main__":
    create_database()
    app.run(debug=True)
