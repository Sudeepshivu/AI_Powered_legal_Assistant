# AI Legal Assistant - React + FastAPI Version

This project has been updated to use React.js with Tailwind CSS as the frontend framework, replacing Streamlit, with a FastAPI backend.

## Architecture

- **Frontend**: React.js with Tailwind CSS (located in `/frontend`)
- **Backend**: FastAPI (backend_api.py)
- **AI Engine**: CrewAI with multiple specialized agents

## Features

- 🔐 User authentication (login/logout)
- 📝 Legal question processing using AI agents
- 📋 Question history tracking
- 👨‍💼 Admin panel for viewing all user questions
- 🎨 Modern, responsive UI with Tailwind CSS
- ⚡ Fast API backend with CORS support

## Setup Instructions

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Set up environment variables (copy env_template.txt to .env and fill in values):
```bash
cp env_template.txt .env
```

3. Start the FastAPI backend:
```bash
python backend_api.py
```

The backend will run on http://localhost:8000

### Frontend Setup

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

The frontend will run on http://localhost:3000

## Usage

1. Open http://localhost:3000 in your browser
2. Login with one of the demo accounts:
   - **Admin**: username: `admin`, password: `password123`
   - **User**: username: `user`, password: `mypassword`
3. Use the Legal Assistant to ask legal questions
4. View your question history
5. (Admin only) Access the admin panel to view all users' questions

## API Endpoints

- `GET /` - API status
- `GET /health` - Health check
- `POST /api/legal-assistant` - Process legal queries
- `POST /api/questions` - Save user questions
- `GET /api/questions` - Get all questions (admin)
- `GET /api/questions/{username}` - Get user-specific questions

## File Structure

```
├── backend_api.py              # FastAPI backend
├── crew.py                     # CrewAI configuration
├── main.py                     # Original CLI interface
├── app.py                      # Legacy Streamlit app (now replaced)
├── requirements.txt            # Python dependencies
├── frontend/                   # React frontend
│   ├── package.json
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── contexts/           # React contexts (auth)
│   │   └── App.jsx            # Main app component
│   └── ...
├── agents/                     # CrewAI agents
├── tasks/                      # CrewAI tasks
└── tools/                      # CrewAI tools
```

## Migration Notes

The original Streamlit application (`app.py`) has been replaced with:
- A React.js frontend with modern UI/UX
- A FastAPI backend with RESTful endpoints
- The same CrewAI agents and functionality
- Enhanced user experience with better state management

## Development

### Frontend Development
```bash
cd frontend
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build
```

### Backend Development
```bash
python backend_api.py  # Start FastAPI server with auto-reload
```

## Production Deployment

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the FastAPI backend with a production server:
```bash
uvicorn backend_api:app --host 0.0.0.0 --port 8000
```

3. Serve the frontend build files with a web server (nginx, Apache, etc.)

## Environment Variables

Make sure to set up your `.env` file with the required API keys and configuration for the CrewAI agents to function properly.
