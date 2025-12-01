# app.py

import streamlit as st
from dotenv import load_dotenv
from crew import legal_assistant_crew
import hashlib
import json
import os
from datetime import datetime

load_dotenv()

st.set_page_config(page_title="AI Legal Assistant", page_icon="🧠", layout="wide")

# Hardcoded user credentials
USERS = {
    "admin": "password123",  # You can change these credentials
    "user": "mypassword"
}

# File to store user questions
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

def save_question(username, question):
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
    except Exception as e:
        st.error(f"Error saving question: {e}")

def get_user_questions(username):
    """Get questions for a specific user"""
    questions = load_questions()
    return [q for q in questions if q["username"] == username]

def set_selected_question(question_text):
    """Set a question as selected for reuse"""
    st.session_state.selected_question = question_text
    st.session_state.reuse_question = True

def hash_password(password):
    """Simple password hashing for demonstration"""
    return hashlib.sha256(password.encode()).hexdigest()

def check_credentials(username, password):
    """Check if username and password are correct"""
    return username in USERS and USERS[username] == password

def login_page():
    """Display login page"""
    st.title("🔐 Login to AI Legal Assistant")
    
    # Create tabs for login and register
    tab1, tab2 = st.tabs(["Login", "Register"])
    
    with tab1:
        st.subheader("Login")
        with st.form("login_form"):
            username = st.text_input("Username")
            password = st.text_input("Password", type="password")
            login_submitted = st.form_submit_button("Login")
            
            if login_submitted:
                if check_credentials(username, password):
                    st.session_state.logged_in = True
                    st.session_state.username = username
                    st.success("Login successful!")
                    st.rerun()
                else:
                    st.error("Invalid username or password")
    
    with tab2:
        st.subheader("Register")
        st.info("For demo purposes, use one of these accounts:")
        st.code("Username: admin, Password: password123")
        st.code("Username: user, Password: mypassword")
        st.markdown("*In a real application, this would allow user registration*")

def main_app():
    """Display main application after login"""
    # Add logout button and question history in sidebar
    with st.sidebar:
        st.write(f"Welcome, {st.session_state.username}!")
        
        if st.button("Logout"):
            st.session_state.logged_in = False
            st.session_state.username = None
            st.rerun()
        
        st.divider()
        
        # Display user's question history
        st.subheader("📋 Your Question History")
        user_questions = get_user_questions(st.session_state.username)
        
        if user_questions:
            # Show recent questions (last 5)
            recent_questions = user_questions[-5:]
            for i, q in enumerate(reversed(recent_questions), 1):
                question_num = len(user_questions) - len(recent_questions) + len(recent_questions) - i + 1
                with st.expander(f"Question {question_num} - {q['timestamp'][:10]}"):
                    st.write(f"**Date:** {q['timestamp']}")
                    st.write(f"**Question:** {q['question']}")
                    
                    # Add reuse button for each question
                    if st.button(f"🔄 Reuse This Question", key=f"reuse_{q['id']}"):
                        set_selected_question(q['question'])
                        st.rerun()
            
            if len(user_questions) > 5:
                st.caption(f"Showing 5 most recent of {len(user_questions)} total questions")
                
                # Add option to view more questions
                if st.button("📜 View All My Questions"):
                    st.session_state.show_all_user_questions = True
        else:
            st.info("No questions asked yet.")
        
        # Show all user questions if requested
        if st.session_state.get("show_all_user_questions", False):
            st.divider()
            st.subheader("📜 All Your Questions")
            if st.button("Hide All Questions"):
                st.session_state.show_all_user_questions = False
                st.rerun()
            
            for i, q in enumerate(reversed(user_questions), 1):
                with st.expander(f"Question {len(user_questions) - i + 1} - {q['timestamp'][:10]}"):
                    st.write(f"**Date:** {q['timestamp']}")
                    st.write(f"**Question:** {q['question']}")
                    if st.button(f"🔄 Reuse This Question", key=f"reuse_all_{q['id']}"):
                        set_selected_question(q['question'])
                        st.rerun()
        
        # Admin view - show all questions
        if st.session_state.username == "admin":
            st.divider()
            st.subheader("👨‍💼 Admin: All Questions")
            all_questions = load_questions()
            if all_questions:
                st.write(f"Total questions: {len(all_questions)}")
                if st.button("View All Questions"):
                    st.session_state.show_all_questions = True
            else:
                st.info("No questions in system yet.")
    
    # Admin panel for viewing all questions
    if st.session_state.username == "admin" and st.session_state.get("show_all_questions", False):
        st.subheader("👨‍💼 Admin Panel - All User Questions")
        all_questions = load_questions()
        
        if st.button("Hide All Questions"):
            st.session_state.show_all_questions = False
            st.rerun()
        
        for q in reversed(all_questions[-10:]):  # Show last 10 questions
            with st.expander(f"ID: {q['id']} - {q['username']} - {q['timestamp']}"):
                st.write(q['question'])
                # Admin can also reuse questions from any user
                if st.button(f"🔄 Reuse Question (Admin)", key=f"admin_reuse_{q['id']}"):
                    set_selected_question(q['question'])
                    st.rerun()
        
        st.divider()
    
    st.title("⚖️ Personal AI Legal Assistant")
    st.markdown(
        "Enter a legal problem in plain English. This assistant will help you:\n"
        "- Understand the legal issue\n"
        "- Find applicable IPC sections\n"
        "- Retrieve matching precedent cases\n"
        "- Generate a formal legal document"
    )

    # Check if a question was selected for reuse
    default_question = ""
    if st.session_state.get("reuse_question", False):
        default_question = st.session_state.get("selected_question", "")
        st.info(f"📝 Reusing previous question. You can edit it below or submit as is.")
        # Clear the reuse flag after displaying the message
        st.session_state.reuse_question = False

    with st.form("legal_form"):
        user_input = st.text_area(
            "📝 Describe your legal issue:", 
            value=default_question,
            height=250,
            help="You can edit the reused question or enter a new one."
        )
        submitted = st.form_submit_button("🔍 Run Legal Assistant")

    if submitted:
        if not user_input.strip():
            st.warning("Please enter a legal issue to analyze.")
        else:
            # Save the question before processing
            save_question(st.session_state.username, user_input.strip())
            
            with st.spinner("🔎 Analyzing your case and preparing legal output..."):
                result = legal_assistant_crew.kickoff(inputs={"user_input": user_input})

            st.success("✅ Legal Assistant completed the workflow!")

            # Display final result
            st.subheader("📄 Final Output")
            st.markdown(result if isinstance(result, str) else str(result))

            # Optional: Expand sections if intermediate steps are structured (later enhancement)

# Initialize session state
if 'logged_in' not in st.session_state:
    st.session_state.logged_in = False
if 'username' not in st.session_state:
    st.session_state.username = None
if 'show_all_questions' not in st.session_state:
    st.session_state.show_all_questions = False
if 'show_all_user_questions' not in st.session_state:
    st.session_state.show_all_user_questions = False
if 'selected_question' not in st.session_state:
    st.session_state.selected_question = ""
if 'reuse_question' not in st.session_state:
    st.session_state.reuse_question = False

# Main application logic
if st.session_state.logged_in:
    main_app()
else:
    login_page()
