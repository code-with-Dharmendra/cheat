module.exports = {
  // Application settings
  app: {
    name: 'Interview Assistant',
    version: '1.0.0',
    description: 'AI-powered coding interview assistance'
  },

  // Window settings
  window: {
    width: 800,
    height: 600,
    minWidth: 600,
    minHeight: 400,
    opacity: 0.95,
    alwaysOnTop: true,
    skipTaskbar: true,
    frame: false,
    transparent: true,
    hasShadow: false
  },

  // Backend settings
  backend: {
    port: process.env.PORT || 3001,
    host: 'localhost',
    cors: {
      origin: ['http://localhost:3000', 'http://localhost:3001'],
      credentials: true
    }
  },

  // OpenAI settings
  openai: {
    model: 'gpt-4',
    maxTokens: 2000,
    temperature: 0.3,
    timeout: 30000
  },

  // Supported languages
  languages: [
    {
      value: 'javascript',
      label: 'JavaScript',
      extension: 'js',
      monacoLanguage: 'javascript'
    },
    {
      value: 'python',
      label: 'Python',
      extension: 'py',
      monacoLanguage: 'python'
    },
    {
      value: 'java',
      label: 'Java',
      extension: 'java',
      monacoLanguage: 'java'
    },
    {
      value: 'cpp',
      label: 'C++',
      extension: 'cpp',
      monacoLanguage: 'cpp'
    }
  ],

  // Difficulty levels
  difficulties: [
    { value: 'easy', label: 'Easy', color: 'green' },
    { value: 'medium', label: 'Medium', color: 'yellow' },
    { value: 'hard', label: 'Hard', color: 'red' }
  ],

  // Keyboard shortcuts
  shortcuts: {
    toggleOverlay: 'CommandOrControl+Space',
    quit: 'CommandOrControl+Shift+Q'
  },

  // Database settings
  database: {
    path: './backend/interview_assistant.db',
    tables: {
      solvedProblems: 'solved_problems',
      settings: 'settings'
    }
  },

  // UI settings
  ui: {
    theme: 'dark',
    primaryColor: '#2563EB',
    secondaryColor: '#9333EA',
    backgroundColor: '#111827',
    textColor: '#FFFFFF'
  }
};
