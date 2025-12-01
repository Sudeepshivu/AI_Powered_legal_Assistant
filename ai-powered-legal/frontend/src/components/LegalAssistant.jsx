import React, { useState, useEffect } from 'react';
import { legalAssistantAPI } from '../utils/api';
import { validateInput } from '../utils/helpers';
import { 
  MagnifyingGlassIcon, 
  DocumentTextIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

const LegalAssistant = ({ onSaveQuestion, selectedQuestion, onClearSelected }) => {
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  // Set selected question when it changes
  useEffect(() => {
    if (selectedQuestion) {
      setUserInput(selectedQuestion);
      onClearSelected();
    }
  }, [selectedQuestion, onClearSelected]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validation = validateInput(userInput);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    setIsLoading(true);
    setError('');
    setResult('');

    try {
      // Save the question
      onSaveQuestion(validation.value);

      // Call the backend API
      const response = await legalAssistantAPI.processQuery(validation.value);
      setResult(response.result);
    } catch (err) {
      console.error('Error calling legal assistant:', err);
      setError(
        err.response?.data?.detail || 
        'An error occurred while processing your request. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          ⚖️ Personal AI Legal Assistant
        </h1>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <InformationCircleIcon className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
            <div className="text-blue-800">
              <p className="font-medium mb-2">Enter a legal problem in plain English. This assistant will help you:</p>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Understand the legal issue</li>
                <li>Find applicable IPC sections</li>
                <li>Retrieve matching precedent cases</li>
                <li>Generate a formal legal document</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="card">
          <label htmlFor="legalIssue" className="block text-sm font-medium text-gray-700 mb-3">
            📝 Describe your legal issue:
          </label>
          
          {selectedQuestion && (
            <div className="mb-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center text-green-800 text-sm">
                <InformationCircleIcon className="h-4 w-4 mr-2" />
                Previous question loaded. You can edit it below or submit as is.
              </div>
            </div>
          )}

          <textarea
            id="legalIssue"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            rows={8}
            className="input-field resize-none"
            placeholder="Example: A man broke into my house at night while my family was sleeping. He stole jewelry and cash from our bedroom. When I confronted him, he threatened me with a knife and ran away. We reported it to the police, but I'm not sure which legal charges should be filed under IPC."
          />

          {error && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center text-red-800 text-sm">
                <ExclamationTriangleIcon className="h-4 w-4 mr-2" />
                {error}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || !userInput.trim()}
            className="mt-4 btn-primary w-full sm:w-auto flex items-center justify-center space-x-2 text-lg py-3 px-8 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Analyzing your case...</span>
              </>
            ) : (
              <>
                <MagnifyingGlassIcon className="h-5 w-5" />
                <span>Run Legal Assistant</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Loading State */}
      {isLoading && (
        <div className="card">
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">🔎 Analyzing your case and preparing legal output...</p>
            <p className="text-sm text-gray-500 mt-2">This may take a few moments...</p>
          </div>
        </div>
      )}

      {/* Results */}
      {result && !isLoading && (
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircleIcon className="h-6 w-6 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-900">Legal Assistant Analysis Complete</h2>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center text-green-800">
              <CheckCircleIcon className="h-5 w-5 mr-2" />
              <span className="font-medium">✅ Legal Assistant completed the workflow!</span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <DocumentTextIcon className="h-5 w-5 text-gray-600" />
              <h3 className="text-lg font-medium text-gray-900">📄 Final Output</h3>
            </div>
            <div className="prose max-w-none">
              <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono bg-white p-4 rounded border overflow-x-auto">
                {result}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LegalAssistant;
