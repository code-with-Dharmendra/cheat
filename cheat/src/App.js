import React, { useState, useEffect, useRef } from 'react';
import MonacoEditor from 'react-monaco-editor';
import { XMarkIcon, MinusIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline';

function App() {
  const [problemText, setProblemText] = useState('');
  const [solution, setSolution] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [difficulty, setDifficulty] = useState('medium');
  const [isLoading, setIsLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const headerRef = useRef(null);

  const languages = [
    { value: 'javascript', label: 'JavaScript', extension: 'js' },
    { value: 'python', label: 'Python', extension: 'py' },
    { value: 'java', label: 'Java', extension: 'java' },
    { value: 'cpp', label: 'C++', extension: 'cpp' }
  ];

  const difficulties = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

  useEffect(() => {
    loadSolvedProblems();
  }, []);

  const loadSolvedProblems = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/problems?limit=100');
      const data = await response.json();
      setSolvedProblems(data);
    } catch (error) {
      console.error('Failed to load problems:', error);
    }
  };

  const handleAskAI = async () => {
    if (!problemText.trim()) {
      alert('Please enter a problem description');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/solve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          problemText: problemText.trim(),
          language,
          difficulty
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setSolution(data.solution);
        await loadSolvedProblems(); // Refresh the list
      } else {
        alert('Failed to get solution: ' + data.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to connect to AI service');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMouseDown = (e) => {
    if (e.target === headerRef.current) {
      setIsDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY });
      window.electronAPI.startDrag(e.clientX, e.clientY);
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      window.electronAPI.drag(e.clientX, e.clientY);
    }
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      window.electronAPI.stopDrag();
    }
  };

  const handleMinimize = () => {
    window.electronAPI.minimize();
  };

  const handleToggleHistory = () => {
    setShowHistory(!showHistory);
  };

  const handleLoadProblem = (problem) => {
    setProblemText(problem.problem_text);
    setSolution(problem.solution);
    setLanguage(problem.language);
    setDifficulty(problem.difficulty || 'medium');
    setShowHistory(false);
  };

  const handleDeleteProblem = async (id) => {
    if (confirm('Are you sure you want to delete this problem?')) {
      try {
        await fetch(`http://localhost:3001/api/problems/${id}`, {
          method: 'DELETE'
        });
        await loadSolvedProblems();
      } catch (error) {
        console.error('Failed to delete problem:', error);
      }
    }
  };

  const editorOptions = {
    selectOnLineNumbers: true,
    roundedSelection: false,
    readOnly: false,
    cursorStyle: 'line',
    automaticLayout: true,
    minimap: { enabled: false },
    scrollBeyondLastLine: false,
    fontSize: 14,
    lineNumbers: 'on',
    wordWrap: 'on'
  };

  return (
    <div 
      className="h-screen bg-gray-900/95 backdrop-blur-sm text-white overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* Header - Draggable */}
      <div 
        ref={headerRef}
        className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 cursor-move select-none"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <QuestionMarkCircleIcon className="h-6 w-6" />
            <span className="font-semibold text-lg">Interview Assistant</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleToggleHistory}
              className="px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-sm transition-colors"
            >
              History
            </button>
            <button
              onClick={handleMinimize}
              className="p-1 hover:bg-blue-500 rounded transition-colors"
            >
              <MinusIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-full">
        {/* Main Content */}
        <div className="flex-1 flex flex-col p-4 space-y-4">
          {/* Language and Difficulty Selection */}
          <div className="flex space-x-4">
            <div>
              <label className="block text-sm font-medium mb-1">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {languages.map(lang => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {difficulties.map(diff => (
                  <option key={diff.value} value={diff.value}>
                    {diff.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Problem Input */}
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Problem Description</label>
            <textarea
              value={problemText}
              onChange={(e) => setProblemText(e.target.value)}
              placeholder="Describe the coding problem you need help with..."
              className="w-full h-32 bg-gray-800 border border-gray-600 rounded p-3 text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Ask AI Button */}
          <button
            onClick={handleAskAI}
            disabled={isLoading || !problemText.trim()}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 transform hover:scale-105"
          >
            {isLoading ? 'Getting AI Solution...' : 'Ask AI'}
          </button>

          {/* Solution Display */}
          {solution && (
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2">AI Solution</label>
              <div className="bg-gray-800 border border-gray-600 rounded overflow-hidden">
                <MonacoEditor
                  height="300"
                  language={language}
                  value={solution}
                  options={editorOptions}
                  theme="vs-dark"
                />
              </div>
            </div>
          )}
        </div>

        {/* History Sidebar */}
        {showHistory && (
          <div className="w-80 bg-gray-800 border-l border-gray-700 p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Solved Problems</h3>
              <button
                onClick={() => setShowHistory(false)}
                className="text-gray-400 hover:text-white"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-3">
              {solvedProblems.map((problem) => (
                <div
                  key={problem.id}
                  className="bg-gray-700 rounded-lg p-3 cursor-pointer hover:bg-gray-600 transition-colors"
                  onClick={() => handleLoadProblem(problem)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs bg-blue-500 px-2 py-1 rounded">
                      {problem.language}
                    </span>
                    <span className="text-xs bg-gray-500 px-2 py-1 rounded">
                      {problem.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 line-clamp-3">
                    {problem.problem_text}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-400">
                      {new Date(problem.timestamp).toLocaleDateString()}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteProblem(problem.id);
                      }}
                      className="text-red-400 hover:text-red-300 text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
