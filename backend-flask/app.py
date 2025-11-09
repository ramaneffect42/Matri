
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import firebase_admin
from firebase_admin import credentials, firestore

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Initialize Firebase Admin
    if not firebase_admin._apps:
        cred_path = os.environ.get("GOOGLE_APPLICATION_CREDENTIALS")
        if not cred_path or not os.path.exists(cred_path):
            raise RuntimeError("Set GOOGLE_APPLICATION_CREDENTIALS to your service account JSON path")
        cred = credentials.Certificate(cred_path)
        firebase_admin.initialize_app(cred)
    db = firestore.client()

    ADMIN_KEY = os.environ.get("ADMIN_KEY", "")

    @app.get("/health")
    def health():
        return {"ok": True}

    @app.post("/api/checkin")
    def checkin():
        data = request.get_json(force=True)
        user_id = data.get("userId")
        if not user_id:
            return jsonify({"error": "userId required"}), 400

        ref = db.collection("users").document(user_id).collection("checkins").document()
        ref.set({
            "timestamp": data.get("timestamp"),
            "symptoms": data.get("symptoms", {}),
            "note": data.get("note", ""),
            "email": data.get("email"),
            "createdAt": firestore.SERVER_TIMESTAMP
        })
        return jsonify({"id": ref.id, "status": "saved"}), 200

    @app.get("/api/users/<uid>/checkins")
    def list_checkins(uid):
        q = db.collection("users").document(uid).collection("checkins").order_by("createdAt", direction=firestore.Query.DESCENDING).limit(50)
        docs = q.stream()
        items = []
        for d in docs:
            item = d.to_dict()
            item["id"] = d.id
            items.append(item)
        return jsonify(items)

    @app.get("/api/users")
    def list_users():
        # demo-level admin lock
        if request.headers.get("X-ADMIN-KEY") != ADMIN_KEY or not ADMIN_KEY:
            return jsonify({"error": "forbidden"}), 403
        docs = db.collection("users").limit(100).stream()
        out = []
        for d in docs:
            data = d.to_dict()
            out.append({"id": d.id, "email": data.get("email"), "language": data.get("language"), "lmp": data.get("lmp")})
        return jsonify(out)

    @app.post("/api/alert")
    def create_alert():
        data = request.get_json(force=True)
        user_id = data.get("userId")
        if not user_id:
            return jsonify({"error": "userId required"}), 400
        ref = db.collection("alerts").document()
        ref.set({"userId": user_id, "message": data.get("message", ""), "createdAt": firestore.SERVER_TIMESTAMP})
        return jsonify({"id": ref.id, "status": "logged"}), 200

    return app

app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
