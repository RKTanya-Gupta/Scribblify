# note_routes.py
from flask import Blueprint, request, jsonify
from bson import ObjectId
from datetime import datetime

def create_note_bp(notes_collection):
    note_bp = Blueprint("notes", __name__)

    # Helper to convert MongoDB note to dict
    def note_to_dict(note):
        note["_id"] = str(note["_id"])
        note["created_at"] = note.get("created_at", "").isoformat() if note.get("created_at") else ""
        note["updated_at"] = note.get("updated_at", "").isoformat() if note.get("updated_at") else ""
        return note

    @note_bp.route('/notes', methods=['POST'])
    def create_note():
        data = request.get_json()
        user_id = data.get("user_id", "default_user")
        note = {
            "user_id": user_id,
            "title": data["title"],
            "content": data["content"],
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        result = notes_collection.insert_one(note)
        return jsonify({"message": "Note created", "id": str(result.inserted_id)}), 201

    @note_bp.route('/notes/<user_id>', methods=['GET'])
    def get_notes(user_id):
        notes = list(notes_collection.find({"user_id": user_id}))
        return jsonify([note_to_dict(n) for n in notes])

    @note_bp.route('/notes/<user_id>/<note_id>', methods=['PUT'])
    def update_note(user_id, note_id):
        data = request.get_json()
        result = notes_collection.update_one(
            {"_id": ObjectId(note_id), "user_id": user_id},
            {"$set": {"title": data["title"], "content": data["content"], "updated_at": datetime.utcnow()}}
        )
        if result.matched_count == 0:
            return jsonify({"message": "Note not found"}), 404
        return jsonify({"message": "Note updated"})

    @note_bp.route('/notes/<user_id>/<note_id>', methods=['DELETE'])
    def delete_note(user_id, note_id):
        result = notes_collection.delete_one({"_id": ObjectId(note_id), "user_id": user_id})
        if result.deleted_count == 0:
            return jsonify({"message": "Note not found"}), 404
        return jsonify({"message": "Note deleted"})

    return note_bp
