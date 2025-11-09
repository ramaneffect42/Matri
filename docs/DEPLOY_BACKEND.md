
# Deploy Flask Backend (Render or Railway)

## Render
1. Push `backend-flask/` to a new GitHub repo.
2. Create a **Render → Web Service**.
3. Environment:
   - `GOOGLE_APPLICATION_CREDENTIALS=/opt/render/project/src/serviceAccount.json`
   - `ADMIN_KEY=change-me`
4. Add the service account JSON file to the repo as `serviceAccount.json` (or use Render disk).
5. Build Command:
   ```
   pip install -r requirements.txt
   ```
6. Start Command:
   ```
   gunicorn -b 0.0.0.0:10000 app:app
   ```
7. Note the public URL and set it as `BACKEND_URL` in the frontend `app.json`.

## Railway
1. New Project → Deploy from GitHub (backend folder).
2. Add variables `GOOGLE_APPLICATION_CREDENTIALS` (path to mounted JSON), `ADMIN_KEY`.
3. Start command: `gunicorn -b 0.0.0.0:5000 app:app`.
