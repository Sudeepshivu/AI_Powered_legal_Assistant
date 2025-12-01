import React, { useState } from 'react';
import { 
  UserGroupIcon, 
  MagnifyingGlassIcon, 
  ClockIcon, 
  DocumentTextIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const AdminPanel = ({ allQuestions, onReuseQuestion }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState('all');

  const filteredQuestions = allQuestions.filter(question => {
    const matchesSearch = question.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         question.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUser = selectedUser === 'all' || question.username === selectedUser;
    return matchesSearch && matchesUser;
  });

  const uniqueUsers = [...new Set(allQuestions.map(q => q.username))];
  
  const userStats = uniqueUsers.map(username => ({
    username,
    count: allQuestions.filter(q => q.username === username).length,
    lastActivity: allQuestions
      .filter(q => q.username === username)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0]?.timestamp
  }));

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          👨‍💼 Admin Panel
        </h1>
        <p className="text-gray-600">
          Manage and view all user questions and system activity.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <DocumentTextIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Questions</p>
              <p className="text-2xl font-bold text-gray-900">{allQuestions.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <UserGroupIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Users</p>
              <p className="text-2xl font-bold text-gray-900">{uniqueUsers.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Questions/User</p>
              <p className="text-2xl font-bold text-gray-900">
                {uniqueUsers.length > 0 ? Math.round(allQuestions.length / uniqueUsers.length) : 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* User Statistics Table */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">User Activity</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Username
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Questions Count
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Activity
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {userStats.map((user) => (
                <tr key={user.username} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-800 font-medium text-sm">
                          {user.username.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{user.username}</div>
                        {user.username === 'admin' && (
                          <span className="text-xs text-blue-600">Administrator</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.count}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.lastActivity ? formatDate(user.lastActivity) : 'No activity'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search questions or users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          
          <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            className="input-field"
          >
            <option value="all">All Users</option>
            {uniqueUsers.map(username => (
              <option key={username} value={username}>{username}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <div className="card text-center py-12">
          <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {allQuestions.length === 0 ? 'No questions in system' : 'No matching questions'}
          </h3>
          <p className="text-gray-600">
            {allQuestions.length === 0 
              ? 'No users have asked any questions yet.'
              : 'Try adjusting your search or filter criteria.'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-sm text-gray-600 mb-4">
            Showing {filteredQuestions.length} of {allQuestions.length} total questions
          </div>
          
          {filteredQuestions
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, 20)
            .map((question) => (
            <div key={question.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full font-medium">
                    ID: {question.id}
                  </span>
                  <div className="h-6 w-6 bg-secondary-100 rounded-full flex items-center justify-center">
                    <span className="text-secondary-800 font-medium text-xs">
                      {question.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{question.username}</span>
                  <div className="flex items-center text-sm text-gray-500">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    {formatDate(question.timestamp)}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-800 whitespace-pre-wrap">
                    {question.question}
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => onReuseQuestion(question.question)}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <span>🔄</span>
                  <span>Reuse Question (Admin)</span>
                </button>
              </div>
            </div>
          ))}
          
          {filteredQuestions.length > 20 && (
            <div className="card text-center py-4">
              <p className="text-gray-600">
                Showing first 20 results. Use search and filters to find specific questions.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
