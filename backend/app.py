from flask import Flask, jsonify
from flask_cors import CORS
from flask_mail import Mail
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

from db import users, notes_collection
from routes.auth_routes import create_auth_bp
from routes.note_routes import create_note_bp

app = Flask(__name__)
CORS(app)

# Secret key
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "defaultsecret")

# ---------------------- MAIL CONFIG ----------------------
app.config["MAIL_SERVER"] = os.getenv("MAIL_SERVER", "smtp.gmail.com")
app.config["MAIL_PORT"] = int(os.getenv("MAIL_PORT", 587))
app.config["MAIL_USE_TLS"] = os.getenv("MAIL_USE_TLS", "True") == "True"
app.config["MAIL_USERNAME"] = os.getenv("MAIL_USERNAME")
app.config["MAIL_PASSWORD"] = os.getenv("MAIL_PASSWORD")
app.config["MAIL_DEFAULT_SENDER"] = os.getenv("MAIL_USERNAME")

mail = Mail(app)
# ----------------------------------------------------------

# Register blueprints
auth_bp = create_auth_bp(users,app.config["SECRET_KEY"], app)  # pass app for Mail + secret key
note_bp = create_note_bp(notes_collection)

app.register_blueprint(auth_bp)
app.register_blueprint(note_bp)

@app.route("/")
def home():
    return jsonify({"message": "Scribblify API is running!"})

if __name__ == "__main__":
    app.run(debug=True)
