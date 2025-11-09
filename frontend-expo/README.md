
# Matri MVP — Expo Client

This is an Expo React Native app (also runs on web via `expo start --web`) implementing:
- Firebase Auth (email/password)
- One-time profile setup (Language, LMP)
- Core Check-in screen with static alert logic
- Submits to Flask `/api/checkin`

## Setup

1. **Install Node & Expo CLI**
   ```bash
   npm i -g expo-cli
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a Firebase project**
   - Enable **Authentication → Email/Password**
   - Create a **Web App** and copy config.
   - Enable **Firestore** in test mode.

4. **Update `app.json` → `expo.extra` with your Firebase config**

5. **Start the app**
   ```bash
   npm run web     # for PWA/web
   npm start       # for QR code on mobile
   ```

6. **Backend URL**
   - By default, `BACKEND_URL` is `http://127.0.0.1:5000`. Change in `app.json` if needed.
