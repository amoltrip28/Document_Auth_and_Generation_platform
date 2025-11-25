# AI-Assisted Document Authoring Platform

A modern, full-stack web application for creating and managing professional Word documents and PowerPoint presentations with AI assistance.

![Platform Screenshot](https://img.shields.io/badge/Status-Active-success)
![Python](https://img.shields.io/badge/Python-3.10+-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![FastAPI](https://img.shields.io/badge/FastAPI-Latest-009688)

## 🌟 Overview

This platform streamlines the creation of professional documents and presentations through an intuitive interface with AI-powered content generation capabilities. Users can organize their work into projects, break content into sections, and manage everything through a beautiful, modern dashboard.

## ✨ Key Features

### 🔐 User Authentication
- Secure JWT-based authentication
- Email/password registration and login
- Persistent sessions with token management
- Protected routes and automatic logout

### 📊 Project Management
- Create Word documents and PowerPoint presentations
- Organize projects with titles and topics
- View all projects in a responsive grid layout
- Track creation dates and section counts

### 📝 Section Organization
- Break documents into structured sections
- Add titles and content to each section
- Automatic section ordering
- Easy section management interface

### 🎨 Modern UI/UX
- Glassmorphism design with backdrop blur effects
- Smooth animations and transitions
- Gradient color schemes (purple-blue)
- Fully responsive design
- Dark theme with vibrant accents
- Professional Inter font typography

## 🛠️ Technology Stack

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLite with SQLAlchemy ORM
- **Authentication**: JWT tokens with password hashing
- **API Documentation**: Auto-generated Swagger UI

### Frontend
- **Framework**: React 18 with Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios with interceptors
- **Styling**: Modern CSS with custom properties
- **State Management**: React Context API

## 📁 Project Structure

```
ai_doc_platform/
├── backend/
│   ├── app/
│   │   ├── routers/          # API route handlers
│   │   │   ├── auth.py       # Authentication endpoints
│   │   │   ├── projects.py   # Project management
│   │   │   └── generation.py # AI generation (placeholder)
│   │   ├── main.py           # FastAPI app with CORS
│   │   ├── models.py         # SQLAlchemy models
│   │   ├── schemas.py        # Pydantic schemas
│   │   ├── crud.py           # Database operations
│   │   ├── auth.py           # JWT utilities
│   │   └── database.py       # Database configuration
│   ├── requirements.txt      # Python dependencies
│   └── sql_app.db           # SQLite database
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── ProjectDetail.jsx
│   │   │   ├── CreateProject.jsx
│   │   │   └── PrivateRoute.jsx
│   │   ├── contexts/         # React contexts
│   │   │   └── AuthContext.jsx
│   │   ├── services/         # API services
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── projectService.js
│   │   ├── App.jsx           # Main app with routing
│   │   ├── main.jsx          # React entry point
│   │   └── index.css         # Global styles
│   ├── package.json          # Node dependencies
│   └── vite.config.js        # Vite configuration
├── run_backend.bat           # Backend startup script
├── README.md                 # This file
└── PROJECT_EXPLANATION.txt   # Detailed documentation
```

## 🚀 Getting Started

### Prerequisites
- Python 3.10 or higher
- Node.js 16 or higher
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/amoltrip28/Document_Auth_and_Generation_platform.git
cd Document_Auth_and_Generation_platform
```

2. **Install Backend Dependencies**
```bash
pip install -r backend/requirements.txt
```

3. **Install Frontend Dependencies**
```bash
cd frontend
npm install
cd ..
```

### Running the Application

#### Start Backend Server
```bash
# Option 1: Using the batch file (Windows)
.\run_backend.bat

# Option 2: Manual start
cd backend
uvicorn app.main:app --reload --port 8000
```

Backend will be available at:
- API: http://127.0.0.1:8000
- Documentation: http://127.0.0.1:8000/docs

#### Start Frontend Development Server
```bash
cd frontend
npm run dev
```

Frontend will be available at: http://localhost:5173

## 📖 Usage Guide

### First Time User

1. **Sign Up**
   - Navigate to http://localhost:5173
   - Click "Sign Up"
   - Enter email and password
   - Automatically logged in after registration

2. **Create a Project**
   - Click "Create Word Document" or "Create PowerPoint"
   - Enter project title and main topic
   - Submit to create project

3. **Add Sections**
   - Open your project
   - Click "Add Section"
   - Enter section title and optional content
   - Sections appear in order

4. **Manage Projects**
   - Click "Browse Projects" to see all projects
   - Click any project card to view details
   - View statistics on dashboard

## 🔌 API Endpoints

### Authentication
- `POST /auth/register` - Create new user account
- `POST /auth/token` - Login and receive JWT token

### Projects
- `GET /projects/` - List all user's projects
- `POST /projects/` - Create new project
- `GET /projects/{id}` - Get project details
- `GET /projects/{id}/sections` - Get project sections
- `POST /projects/{id}/sections` - Add section to project

## 🎯 Features in Detail

### Authentication Flow
- User registers with email/password
- Backend hashes password and stores user
- JWT token issued on login
- Token stored in localStorage
- Automatic token inclusion in API requests
- Auto-redirect on token expiration

### Project Management
- Create projects with document type selection
- View all projects in grid layout
- Click to view project details
- See creation date and section count
- Organized by document type (Word/PowerPoint)

### Section Management
- Add sections with titles and content
- Automatic ordering by index
- View all sections in project
- Empty state prompts for first section

## 🔒 Security Features

- **Password Hashing**: Bcrypt for secure password storage
- **JWT Tokens**: Stateless authentication
- **CORS Protection**: Configured for frontend origin only
- **Protected Routes**: Authentication required for sensitive pages
- **Input Validation**: Client and server-side validation
- **Token Expiration**: Automatic logout on expired tokens

## 🎨 Design Philosophy

The platform features a modern, premium design with:
- **Glassmorphism**: Frosted glass effects on cards
- **Smooth Animations**: Fade-in, slide-in, and hover effects
- **Gradient Accents**: Purple-blue gradient color scheme
- **Responsive Layout**: Works on all screen sizes
- **Dark Theme**: Easy on the eyes with vibrant highlights
- **Professional Typography**: Inter font family

## 🚧 Future Enhancements

- [ ] AI content generation with Google Gemini API
- [ ] Export to Word (.docx) and PowerPoint (.pptx)
- [ ] Section editing and deletion
- [ ] Project deletion
- [ ] Rich text editor for content
- [ ] Document templates
- [ ] Collaboration features
- [ ] File uploads
- [ ] Version history
- [ ] User settings page

## 📝 Database Schema

### Users
- `id` - Primary key
- `email` - Unique user email
- `hashed_password` - Bcrypt hashed password
- `is_active` - Account status

### Projects
- `id` - Primary key
- `title` - Project name
- `document_type` - "word" or "powerpoint"
- `main_topic` - Project description
- `owner_id` - Foreign key to Users
- `created_at` - Timestamp

### Sections
- `id` - Primary key
- `section_title` - Section name
- `order_index` - Position in document
- `content` - Section content (optional)
- `project_id` - Foreign key to Projects

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Amol Tripathi**
- GitHub: [@amoltrip28](https://github.com/amoltrip28)

## 🙏 Acknowledgments

- FastAPI for the excellent backend framework
- React team for the powerful frontend library
- Vite for lightning-fast development experience

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Built with ❤️ using FastAPI and React**
