import React, { useState } from 'react';
import { ClockIcon, DocumentTextIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const QuestionHistory = ({ questions, onReuseQuestion }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredQuestions = questions.filter(question =>
    question.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          📋 Question History
        </h1>
        <p className="text-gray-600">
          View and manage all your previous legal questions.
        </p>
      </div>

      {/* Search */}
      <div className="card mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search your questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <div className="card text-center py-12">
          <ClockIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {questions.length === 0 ? 'No questions yet' : 'No matching questions'}
          </h3>
          <p className="text-gray-600">
            {questions.length === 0 
              ? 'Start by asking your first legal question in the Legal Assistant tab.'
              : 'Try adjusting your search terms to find what you\'re looking for.'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-sm text-gray-600 mb-4">
            Showing {filteredQuestions.length} of {questions.length} questions
          </div>
          
          {filteredQuestions.map((question, index) => (
            <div key={question.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full font-medium">
                    Question #{questions.length - questions.indexOf(question)}
                  </span>
                  <div className="flex items-center text-sm text-gray-500">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    {formatDate(question.timestamp)}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-lg font-medium text-gray-900 mb-2 flex items-center">
                  <DocumentTextIcon className="h-5 w-5 mr-2 text-gray-600" />
                  Legal Issue Description
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-800 whitespace-pre-wrap">
                    {question.question}
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => onReuseQuestion(question.question)}
                  className="btn-primary flex items-center space-x-2"
                >
                  <span>🔄</span>
                  <span>Reuse This Question</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuestionHistory;
