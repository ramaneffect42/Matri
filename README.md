
# Matri (MVP)

## Quick Start

### 1) Firebase Setup (one-time)
1. Create a Firebase project.
2. Enable **Authentication → Email/Password**.
3. Enable **Firestore (Native)**.
4. Create **Web App** credentials → copy config into `frontend-expo/app.json → expo.extra`.
5. Generate a **Service Account JSON** and set env var for backend:
   ```bash
   export GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/serviceAccount.json
   ```

### 2) Run Backend (Terminal A)
```bash
cd backend-flask
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python app.py  # serves http://127.0.0.1:5000
```

### 3) Run Frontend (Terminal B)
```bash
cd frontend-expo
npm install
npm run web   # open browser, or use Expo Go on phone with npm start
```

### 4) Flow to Demo
1. Sign up with email/password.
2. Fill **Language** and **LMP**.
3. Go to **Daily Check-in** and toggle symptoms.
4. If you mark **Severe Headache** or **Severe Bleeding**, an **immediate alert** appears.
5. Submit → saved to Firestore via the Flask API.

## Directory
- `frontend-expo/` — Expo client
- `backend-flask/` — Flask API
- `docs/` — screenshots & architecture

## Next Steps (post-MVP)
- Role-based caregiver dashboard & notifications
- Automated prompt scheduler
- Offline-first caching (Service Worker + local DB)
