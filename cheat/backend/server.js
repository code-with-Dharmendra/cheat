const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const OpenAI = require('openai');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Initialize SQLite database
const dbPath = path.join(__dirname, 'interview_assistant.db');
const db = new sqlite3.Database(dbPath);

// Create tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS solved_problems (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    problem_text TEXT NOT NULL,
    solution TEXT NOT NULL,
    language TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    difficulty TEXT,
    tags TEXT
  )`);
  
  db.run(`CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  )`);
});

// API Routes
app.post('/api/solve', async (req, res) => {
  try {
    const { problemText, language, difficulty } = req.body;
    
    if (!problemText) {
      return res.status(400).json({ error: 'Problem text is required' });
    }

    // Create system prompt based on language
    const languagePrompts = {
      'javascript': 'You are an expert JavaScript developer. Provide clean, efficient, and well-commented code solutions.',
      'python': 'You are an expert Python developer. Provide clean, efficient, and well-commented code solutions.',
      'java': 'You are an expert Java developer. Provide clean, efficient, and well-commented code solutions.',
      'cpp': 'You are an expert C++ developer. Provide clean, efficient, and well-commented code solutions.'
    };

    const systemPrompt = languagePrompts[language] || 'You are an expert software developer. Provide clean, efficient, and well-commented code solutions.';

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: `Please solve this coding problem and provide a complete solution with explanation:\n\n${problemText}`
        }
      ],
      max_tokens: 2000,
      temperature: 0.3
    });

    const solution = completion.choices[0].message.content;

    // Save to database
    const stmt = db.prepare(`
      INSERT INTO solved_problems (problem_text, solution, language, difficulty, tags)
      VALUES (?, ?, ?, ?, ?)
    `);
    
    stmt.run(problemText, solution, language, difficulty || 'medium', JSON.stringify([]), (err) => {
      if (err) {
        console.error('Database error:', err);
      }
    });
    stmt.finalize();

    res.json({
      success: true,
      solution,
      language,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('OpenAI API error:', error);
    res.status(500).json({
      error: 'Failed to get solution',
      details: error.message
    });
  }
});

// Get solved problems
app.get('/api/problems', (req, res) => {
  const { language, limit = 50 } = req.query;
  
  let query = 'SELECT * FROM solved_problems';
  let params = [];
  
  if (language) {
    query += ' WHERE language = ?';
    params.push(language);
  }
  
  query += ' ORDER BY timestamp DESC LIMIT ?';
  params.push(parseInt(limit));

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get problem by ID
app.get('/api/problems/:id', (req, res) => {
  const { id } = req.params;
  
  db.get('SELECT * FROM solved_problems WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Problem not found' });
    }
    res.json(row);
  });
});

// Delete problem
app.delete('/api/problems/:id', (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM solved_problems WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Problem not found' });
    }
    res.json({ success: true, message: 'Problem deleted' });
  });
});

// Get statistics
app.get('/api/stats', (req, res) => {
  db.get(`
    SELECT 
      COUNT(*) as total_problems,
      COUNT(DISTINCT language) as languages_used,
      MAX(timestamp) as last_solved
    FROM solved_problems
  `, (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(row);
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Interview Assistant backend running on port ${PORT}`);
  console.log(`Database path: ${dbPath}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('Shutting down server...');
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed.');
    }
    process.exit(0);
  });
});
