
# Matri MVP — Flask Backend

Simple Flask API with a single endpoint:
- `POST /api/checkin` → saves a check-in document to Firestore at `users/{uid}/checkins/{autoId}`

## Setup

1. **Python env**
   ```bash
   cd backend-flask
   python -m venv .venv
   source .venv/bin/activate  # Windows: .venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. **Firebase Admin credentials**
   - In your Firebase project, go to **Project Settings → Service Accounts → Generate new private key**.
   - Save the JSON file locally and set env var:
     ```bash
     export GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/serviceAccount.json
     ```

3. **Run the API**
   ```bash
   python app.py
   # or production-ish:
   gunicorn -b 0.0.0.0:5000 app:app
   ```

4. **CORS**
   - Enabled for all origins (MVP). Lock it down later.
