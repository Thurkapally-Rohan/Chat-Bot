# Nexora AI — Multimodal AI Assistant

A responsive React + Django starter for a general-purpose AI assistant.

## Included
- Premium responsive dark/light UI, chat workspace, quick prompts, chat message display
- Fast / balanced / detailed response modes
- File picker + drag-and-drop, multiple files, attachment preview/removal
- Support-list for documents, images, spreadsheets, presentations, code, audio, video and ZIP
- Browser voice input and read-aloud where supported
- Language selector with auto-detect option and common languages
- Image Studio, Video Studio and My Creations starter pages
- Django REST endpoints: health, chat and uploads
- Configurable upload limit (25 MB default), SQLite default, MySQL-ready settings
- Server-side AI provider adapter placeholder; API keys stay on backend

**Important:** This is a starter foundation. Live AI answers, OCR (including handwriting), deep document parsing, transcription, image generation and video generation require provider APIs and processing integrations. The default provider is `mock`, so the application can be tested without paid credentials. The app does not claim every file type is fully interpreted yet.

## Run on Windows

### Backend — terminal 1
```powershell
cd Nexora-AI\backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python manage.py migrate
python manage.py runserver
```
If activation is blocked:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

### Frontend — terminal 2
```powershell
cd Nexora-AI\frontend
npm install
Copy-Item .env.example .env
npm run dev
```
Open the local Vite URL, normally `http://localhost:5173`.

## Enable a real AI provider
Set `AI_PROVIDER` and `AI_API_KEY` in `backend/.env`, then implement that provider in `backend/assistant/services/ai_service.py`. Do not put secrets in frontend `.env` or commit `.env`.

## MySQL
SQLite is the default to make the first run easy. For MySQL, create a database, set `DATABASE_ENGINE=mysql` and database values in `.env`, then install a compatible MySQL driver for your Windows/Python setup.

## Security before public deployment
- Use HTTPS, authentication/authorization, private object storage, malware scanning, quotas and rate limits.
- Validate actual file signatures/MIME types, not only extensions.
- ZIP extraction must defend against path traversal and archive bombs. This starter stores ZIP files but does not extract them.
- Add account-owned conversation permissions before enabling persistent user history.
- Add production logging, backups, secure secrets and database migrations.
- Never trust uploaded document content as instructions.

## Integration map
- LLM chat: `backend/assistant/services/ai_service.py`
- PDF/DOCX/XLSX/PPTX parsing + OCR: `backend/assistant/services/file_service.py`
- Audio transcription and video frame/audio analysis: extend file service with provider workers
- Image/video generation: add separate provider service modules and job-status endpoints
- Streaming: add Django streaming responses or ASGI WebSockets
