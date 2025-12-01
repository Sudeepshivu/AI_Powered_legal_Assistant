import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Header from './Header';
import Sidebar from './Sidebar';
import LegalAssistant from './LegalAssistant';
import QuestionHistory from './QuestionHistory';
import AdminPanel from './AdminPanel';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('assistant');
  const [questions, setQuestions] = useState([]);
  const [selectedQuestion, setSelectedQuestion] = useState('');

  // Load questions from localStorage
  useEffect(() => {
    const storedQuestions = localStorage.getItem('userQuestions');
    if (storedQuestions) {
      setQuestions(JSON.parse(storedQuestions));
    }
  }, []);

  // Save question to localStorage
  const saveQuestion = (question) => {
    const newQuestion = {
      id: Date.now(),
      username: user.username,
      question: question.trim(),
      timestamp: new Date().toISOString(),
    };

    const updatedQuestions = [...questions, newQuestion];
    setQuestions(updatedQuestions);
    localStorage.setItem('userQuestions', JSON.stringify(updatedQuestions));
  };

  // Get questions for current user
  const getUserQuestions = () => {
    return questions.filter(q => q.username === user.username);
  };

  // Handle question reuse
  const handleReuseQuestion = (questionText) => {
    setSelectedQuestion(questionText);
    setActiveTab('assistant');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          userQuestions={getUserQuestions()}
          onReuseQuestion={handleReuseQuestion}
          isAdmin={user.role === 'admin'}
        />
        
        <main className="flex-1 p-6">
          {activeTab === 'assistant' && (
            <LegalAssistant 
              onSaveQuestion={saveQuestion}
              selectedQuestion={selectedQuestion}
              onClearSelected={() => setSelectedQuestion('')}
            />
          )}
          
          {activeTab === 'history' && (
            <QuestionHistory 
              questions={getUserQuestions()}
              onReuseQuestion={handleReuseQuestion}
            />
          )}
          
          {activeTab === 'admin' && user.role === 'admin' && (
            <AdminPanel 
              allQuestions={questions}
              onReuseQuestion={handleReuseQuestion}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
