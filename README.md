# 🏠 StudentStay

A full-stack student housing platform designed to help students discover, compare, and book verified rental properties near their campuses. This repository is a **monorepo** containing both the Django REST API backend and the React (Vite) frontend.

---

## 📖 Project Overview

StudentStay is a property-listing and booking platform tailored for students. Landlords and owners can list properties, manage bookings, and track performance, while students can search, favorite, review, and book verified student-friendly accommodations.

The project is organized as a monorepo so that the backend and frontend can be developed, versioned, and deployed together from a single repository.

---

## ✨ Features

### For Students
- 🔍 Search and filter properties (location, price, type, gender, amenities)
- 🏷 View detailed property listings with image galleries and maps
- ❤️ Save favorites / wishlist
- 📅 Book properties and manage booking requests
- ⭐ Leave reviews and ratings
- 👤 Profile management & secure authentication

### For Property Owners
- 📋 List and manage properties
- 📦 Handle incoming booking requests (approve / reject)
- 📊 View property statistics and analytics
- 👤 Profile & security settings

### Admin / Superuser
- 🛠 Admin dashboard with analytics
- 👥 User and property oversight
- 🔐 Role-based access control (Student, Owner, Admin, Superuser)

### Platform
- 🔐 JWT-based authentication with automatic token refresh
- 📱 Responsive UI built with React, Tailwind CSS & shadcn/ui
- 🗄 RESTful API with OpenAPI documentation (drf-spectacular)

---

## 🧰 Tech Stack

| Layer      | Technology                                                              |
|------------|-------------------------------------------------------------------------|
| Backend    | Django 5.2, Django REST Framework, SimpleJWT, PostgreSQL / SQLite       |
| Frontend   | React 19, Vite 8, Tailwind CSS 4, shadcn/ui, Framer Motion, Axios      |
| Auth       | JWT (access + refresh tokens) with role-based permissions               |
| API Docs   | drf-spectacular (Swagger / OpenAPI)                                     |
| Deployment | Render (Backend), Vercel (Frontend)                                     |

---

## 📁 Folder Structure

```
StudentStayS/
│
├── backend/                  # Django REST API
│   ├── accounts/             # Users, authentication, profiles
│   ├── config/               # Django project settings (wsgi, urls, settings)
│   ├── properties/           # Property listings, bookings, reviews
│   ├── manage.py             # Django management script
│   └── requirements.txt      # Python dependencies
│
├── frontend/                 # React + Vite frontend
│   ├── public/               # Static public assets
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── context/          # Auth & Theme context
│   │   ├── hooks/            # Custom React hooks
│   │   ├── layouts/          # Layout components
│   │   ├── lib/              # Utility helpers
│   │   ├── pages/            # Route pages
│   │   ├── routes/           # Route definitions
│   │   ├── services/         # API service layer (axios)
│   │   └── utils/            # Utility functions
│   ├── package.json          # Frontend dependencies & scripts
│   └── vite.config.js        # Vite configuration
│
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm

---

### ⚙️ Backend Setup

```bash
# Navigate to the backend
cd backend

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate      # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Apply database migrations
python manage.py migrate

# (Optional) Create a superuser
python manage.py createsuperuser

# Run the development server
python manage.py runserver
```

The API will be available at `http://127.0.0.1:8000/`.

> **Note:** Create a `.env` file in the backend with your secret key, database URL, and CORS origin. See `.gitignore` for excluded env files.

---

### ⚙️ Frontend Setup

```bash
# Navigate to the frontend
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend will be available at `http://localhost:5173/`.

> **Note:** Create a `.env` file in the frontend with your API base URL:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

---

## ☁️ Deployment

### Render (Backend)

| Setting           | Value                          |
|-------------------|--------------------------------|
| Repository        | StudentStayS                   |
| Root Directory    | `backend`                      |
| Runtime           | Python                         |
| Build Command     | `pip install -r requirements.txt` |
| Start Command     | `gunicorn config.wsgi`         |

Add the required environment variables in Render (e.g. `SECRET_KEY`, `DATABASE_URL`, `ALLOWED_HOSTS`, `PRODUCTION_CORS_ORIGIN`).

---

### Vercel (Frontend)

| Setting               | Value                     |
|-----------------------|---------------------------|
| Repository            | StudentStayS              |
| Framework             | Vite                      |
| Root Directory        | `frontend`                |
| Build Command         | `npm run build`           |
| Output Directory      | `dist`                    |
| Environment Variables | `VITE_API_URL=https://YOUR_RENDER_BACKEND_URL/api` |

---

## 📸 Screenshots

*(Add screenshots of the application here. Recommended:)*

- Home page / hero section
- Property listing grid
- Property details page
- Student dashboard
- Owner dashboard
- Admin dashboard

> To add screenshots, place image files in a `screenshots/` folder and reference them with markdown, e.g. `![Home](screenshots/home.png)`.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

---

Made with ❤️ by the StudentStay team.
