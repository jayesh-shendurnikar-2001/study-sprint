# StudySprint

A full-stack study productivity app built with React, Redux Toolkit, Django REST Framework, and JWT authentication.

## Quick start

### Backend

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
py manage.py migrate
py manage.py runserver
```

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and expects the API at `http://localhost:8000/api`.

