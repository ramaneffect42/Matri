
# Deploy Frontend (Expo Web or Firebase Hosting)

## Expo Web
1. In `frontend-expo/`, ensure `app.json → expo.extra.BACKEND_URL` points to your deployed API.
2. Run locally: `npm run web`.

## Firebase Hosting (optional)
1. `npm install -g firebase-tools`
2. `firebase login`
3. `firebase init hosting` (select an existing Firebase project)
4. Build:
   ```bash
   npx expo export --platform web
   # or: npx expo export:web (depending on Expo version)
   ```
5. Deploy:
   ```bash
   firebase deploy
   ```

> For mobile, you can run via Expo Go for demo without store submission.
