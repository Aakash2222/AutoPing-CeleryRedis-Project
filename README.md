# Reminder System - Django & Next.js

A simple email reminder system with Django backend and Next.js frontend.

## Features

- Create reminders with email, message, and scheduled send time
- View all reminders with their status (PENDING, SENT, FAILED)
- Simple form interface to schedule reminders "X minutes" from now
- RESTful API for managing reminders

## Project Structure

```
├── backend/          # Django REST API
│   ├── reminder_project/  # Django project settings
│   └── reminders/         # Reminder app with models and API
└── frontend/         # Next.js application
    └── app/          # Next.js app directory
```

## Backend (Django)

### Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run migrations:
```bash
python manage.py migrate
```

5. Create a superuser (optional, for admin access):
```bash
python manage.py createsuperuser
```

6. Start the development server:
```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000`

### API Endpoints

- `GET /api/reminders/` - List all reminders
- `POST /api/reminders/` - Create a new reminder
  - Body: `{ "email": "user@example.com", "message": "Your message", "send_at": "2024-01-01T12:00:00Z" }`

### Admin Panel

Access the Django admin at `http://localhost:8000/admin/` (requires superuser)

## Frontend (Next.js)

### Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Usage

1. Start the Django backend server (port 8000)
2. Start the Next.js frontend server (port 3000)
3. Open `http://localhost:3000` in your browser
4. Fill in the form:
   - Enter recipient email
   - Enter reminder message
   - Enter number of minutes until the reminder should be sent
5. Click "Create Reminder" to save it
6. View all reminders in the list below the form

## Technologies

- **Backend**: Django 4.2, Django REST Framework
- **Frontend**: Next.js 14, React 18, TypeScript
- **Database**: SQLite (default, can be changed in settings)

## Notes

- This is a simple reminder storage system - no actual email sending is implemented
- No background jobs, scheduling, or async processing (as per requirements)
- Reminders are stored with their scheduled time and status
