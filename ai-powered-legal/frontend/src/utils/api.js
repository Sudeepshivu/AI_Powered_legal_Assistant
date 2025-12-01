import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API functions
export const legalAssistantAPI = {
  // Process legal query
  processQuery: async (userInput) => {
    const response = await api.post('/api/legal-assistant', {
      user_input: userInput
    });
    return response.data;
  },

  // Save question
  saveQuestion: async (username, question) => {
    const response = await api.post('/api/questions', {
      username,
      question
    });
    return response.data;
  },

  // Get all questions (admin)
  getAllQuestions: async () => {
    const response = await api.get('/api/questions');
    return response.data;
  },

  // Get user questions
  getUserQuestions: async (username) => {
    const response = await api.get(`/api/questions/${username}`);
    return response.data;
  },

  // Health check
  healthCheck: async () => {
    const response = await api.get('/health');
    return response.data;
  }
};

export default api;
