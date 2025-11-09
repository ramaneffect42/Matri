
# Setup Guide (Detailed)

## Firebase (Console)
1. Create project → Enable Firestore (Native).
2. Authentication → Sign-in method → Email/Password → Enable.
3. Project Settings → General → Your apps → Web app → Register app.
4. Copy the firebase config values into `frontend-expo/app.json` under `expo.extra`.
5. Project Settings → Service Accounts → Generate new private key → Download JSON.

## Frontend Config
- Edit `frontend-expo/app.json` → `expo.extra` with your Firebase values.
- `BACKEND_URL` defaults to `http://127.0.0.1:5000`.

## Backend Config
- Set env var for credentials:
  ```bash
  export GOOGLE_APPLICATION_CREDENTIALS=/abs/path/serviceAccount.json
  ```

## Testing
- Start backend then frontend.
- Sign up, complete onboarding, submit check-in.
- In Firestore, you should see:
  - `users/{uid}` document (profile created by app on save)
  - `users/{uid}/checkins/{autoId}` documents after submissions.
