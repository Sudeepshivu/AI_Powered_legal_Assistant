import React, { useState } from 'react';
import { 
  ChatBubbleLeftRightIcon, 
  ClockIcon, 
  UserGroupIcon, 
  ChevronDownIcon,
  ChevronRightIcon 
} from '@heroicons/react/24/outline';

const Sidebar = ({ activeTab, setActiveTab, userQuestions, onReuseQuestion, isAdmin }) => {
  const [showRecentQuestions, setShowRecentQuestions] = useState(true);

  const menuItems = [
    { id: 'assistant', label: 'Legal Assistant', icon: ChatBubbleLeftRightIcon },
    { id: 'history', label: 'Question History', icon: ClockIcon },
    ...(isAdmin ? [{ id: 'admin', label: 'Admin Panel', icon: UserGroupIcon }] : [])
  ];

  const recentQuestions = userQuestions.slice(-5).reverse();

  return (
    <aside className="w-80 bg-white shadow-sm border-r border-gray-200 min-h-screen">
      <div className="p-6">
        {/* Navigation Menu */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeTab === item.id
                    ? 'bg-primary-50 text-primary-700 border border-primary-200'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Recent Questions */}
        {userQuestions.length > 0 && (
          <div className="mt-8">
            <button
              onClick={() => setShowRecentQuestions(!showRecentQuestions)}
              className="flex items-center justify-between w-full text-left text-sm font-medium text-gray-900 mb-3"
            >
              <span>Recent Questions</span>
              {showRecentQuestions ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : (
                <ChevronRightIcon className="h-4 w-4" />
              )}
            </button>

            {showRecentQuestions && (
              <div className="space-y-2">
                {recentQuestions.map((question, index) => (
                  <div key={question.id} className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-500 mb-1">
                      {new Date(question.timestamp).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-gray-800 line-clamp-3 mb-2">
                      {question.question.length > 100 
                        ? `${question.question.substring(0, 100)}...` 
                        : question.question}
                    </div>
                    <button
                      onClick={() => onReuseQuestion(question.question)}
                      className="text-xs text-primary-600 hover:text-primary-800 font-medium"
                    >
                      🔄 Reuse This Question
                    </button>
                  </div>
                ))}
                
                {userQuestions.length > 5 && (
                  <button
                    onClick={() => setActiveTab('history')}
                    className="w-full text-center text-xs text-gray-500 hover:text-gray-700 py-2"
                  >
                    View all {userQuestions.length} questions →
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
