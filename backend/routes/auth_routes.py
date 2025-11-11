from flask import Blueprint, request, jsonify
import bcrypt, jwt, os, re
from datetime import datetime, timedelta
from flask_mail import Message
from dotenv import load_dotenv

load_dotenv()

def create_auth_bp(users_collection,secret_key, app):
    auth_bp = Blueprint("auth", __name__)
    mail = app.extensions.get("mail")  # use the initialized Mail instance
    secret_key = app.config["SECRET_KEY"]
    reset_expiry = int(os.getenv("RESET_TOKEN_EXPIRY_MINUTES", 15))
    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:3000")

    # Email validation helper
    def is_valid_email(email):
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return re.match(pattern, email) is not None

    # -------------------- SIGNUP --------------------
    @auth_bp.route("/api/signup", methods=["POST"])
    def signup():
        data = request.get_json()
        username = data.get("username", "").strip()
        email = data.get("email", "").strip()
        password = data.get("password", "").strip()

        if not username or not email or not password:
            return jsonify({"message": "All fields are required"}), 400
        if not is_valid_email(email):
            return jsonify({"message": "Invalid email format"}), 400
        if users_collection.find_one({"username": username}):
            return jsonify({"message": "Username already exists"}), 400
        if users_collection.find_one({"email": email}):
            return jsonify({"message": "Email already registered"}), 400

        hashed_pw = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
        users_collection.insert_one({
            "username": username,
            "email": email,
            "password": hashed_pw
        })
        return jsonify({"message": "Signup successful"}), 201

    # -------------------- LOGIN --------------------
    @auth_bp.route("/api/login", methods=["POST"])
    def login():
        data = request.get_json()
        username = data.get("username", "").strip()
        password = data.get("password", "").strip()

        if not username or not password:
            return jsonify({"message": "Both username and password are required"}), 400

        user = users_collection.find_one({"username": username})
        if not user:
            return jsonify({"message": "User not found"}), 404

        if bcrypt.checkpw(password.encode(), user["password"].encode()):
            token = jwt.encode(
                {"username": username, "exp": datetime.utcnow() + timedelta(hours=1)},
                secret_key,
                algorithm="HS256"
            )
            return jsonify({
                "message": "Login successful",
                "token": token,
                "username": username
            }), 200
        else:
            return jsonify({"message": "Wrong password"}), 401

    # -------------------- FORGOT PASSWORD --------------------
    @auth_bp.route("/api/forgot-password", methods=["POST"])
    def forgot_password():
        data = request.get_json()
        email = data.get("email")

        if not email:
            return jsonify({"message": "Email is required"}), 400

        user = users_collection.find_one({"email": email})
        if not user:
            return jsonify({"message": "User not found"}), 404

        # Generate reset token
        reset_token = jwt.encode(
            {"email": email, "exp": datetime.utcnow() + timedelta(minutes=reset_expiry)},
            secret_key,
            algorithm="HS256"
        )

        reset_link = f"{frontend_url}/reset-password/{reset_token}"

        try:
            msg = Message(
                subject="Scribblify Password Reset",
                recipients=[email],
                body=f"""Hi {user['username']},

You requested to reset your Scribblify password.
Click the link below to reset your password:

{reset_link}

This link will expire in {reset_expiry} minutes.

If you did not request this, please ignore this email.

— Scribblify Team"""
            )
            mail.send(msg)
            return jsonify({"message": f"Password reset link sent to {email}"}), 200
        except Exception as e:
            return jsonify({"message": f"Failed to send email: {str(e)}"}), 500

    # -------------------- RESET PASSWORD --------------------
    @auth_bp.route("/api/reset-password", methods=["POST"])
    def reset_password():
        data = request.get_json()
        token = data.get("token")
        new_password = data.get("new_password")

        if not token or not new_password:
            return jsonify({"message": "Token and new password are required"}), 400

        try:
            payload = jwt.decode(token, secret_key, algorithms=["HS256"])
            email = payload.get("email")
        except jwt.ExpiredSignatureError:
            return jsonify({"message": "Reset token expired"}), 400
        except jwt.InvalidTokenError:
            return jsonify({"message": "Invalid reset token"}), 400

        hashed_pw = bcrypt.hashpw(new_password.encode(), bcrypt.gensalt()).decode()
        users_collection.update_one({"email": email}, {"$set": {"password": hashed_pw}})

        return jsonify({"message": "Password reset successfully"}), 200

    return auth_bp
