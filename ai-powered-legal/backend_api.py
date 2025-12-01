# Backend API for AI Legal Assistant
# This replaces the Streamlit app with a FastAPI backend

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from crew import legal_assistant_crew
import json
import os
from datetime import datetime

load_dotenv()

app = FastAPI(title="AI Legal Assistant API", version="1.0.0")

# CORS middleware to allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class LegalAssistantRequest(BaseModel):
    user_input: str

class LegalAssistantResponse(BaseModel):
    result: str
    success: bool

class QuestionSaveRequest(BaseModel):
    username: str
    question: str

# File to store user questions (same as Streamlit app)
QUESTIONS_FILE = "user_questions.json"

def load_questions():
    """Load stored questions from file"""
    if os.path.exists(QUESTIONS_FILE):
        try:
            with open(QUESTIONS_FILE, 'r', encoding='utf-8') as f:
                return json.load(f)
        except (json.JSONDecodeError, FileNotFoundError):
            return []
    return []

def save_question(username: str, question: str):
    """Save a user question with timestamp"""
    questions = load_questions()
    question_entry = {
        "username": username,
        "question": question,
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "id": len(questions) + 1
    }
    questions.append(question_entry)
    
    try:
        with open(QUESTIONS_FILE, 'w', encoding='utf-8') as f:
            json.dump(questions, f, indent=2, ensure_ascii=False)
        return question_entry
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error saving question: {e}")

@app.get("/")
async def root():
    return {"message": "AI Legal Assistant API is running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.post("/api/legal-assistant", response_model=LegalAssistantResponse)
async def process_legal_query(request: LegalAssistantRequest):
    """
    Process a legal query using the CrewAI legal assistant
    """
    try:
        if not request.user_input.strip():
            raise HTTPException(status_code=400, detail="User input cannot be empty")
        
        # Run the legal assistant crew
        result = legal_assistant_crew.kickoff(inputs={"user_input": request.user_input})
        
        # Convert result to string if it's not already
        result_str = result if isinstance(result, str) else str(result)
        
        return LegalAssistantResponse(
            result=result_str,
            success=True
        )
        
    except Exception as e:
        print(f"Error processing legal query: {e}")
        raise HTTPException(
            status_code=500, 
            detail=f"Error processing legal query: {str(e)}"
        )

@app.post("/api/questions")
async def save_user_question(request: QuestionSaveRequest):
    """
    Save a user question to the questions file
    """
    try:
        question_entry = save_question(request.username, request.question)
        return {"success": True, "question_id": question_entry["id"]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/questions")
async def get_all_questions():
    """
    Get all questions (for admin use)
    """
    try:
        questions = load_questions()
        return {"questions": questions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error loading questions: {e}")

@app.get("/api/questions/{username}")
async def get_user_questions(username: str):
    """
    Get questions for a specific user
    """
    try:
        questions = load_questions()
        user_questions = [q for q in questions if q["username"] == username]
        return {"questions": user_questions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error loading user questions: {e}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
