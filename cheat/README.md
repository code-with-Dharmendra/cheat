# Interview Assistant

A powerful desktop application built with Electron.js and React that provides AI-powered coding assistance for technical interviews. Features a floating overlay window with Monaco code editor and OpenAI GPT-4 integration.

## Features

- 🪟 **Floating Overlay**: Always-on-top, draggable window that stays above other applications
- 🤖 **AI Integration**: Powered by OpenAI GPT-4 for intelligent coding solutions
- 💻 **Monaco Editor**: Professional code editor with syntax highlighting for multiple languages
- 🌍 **Multi-Language Support**: JavaScript, Python, Java, and C++
- ⌨️ **Keyboard Shortcuts**: Ctrl+Space to toggle overlay, Ctrl+Shift+Q to quit
- 💾 **Local Database**: SQLite storage for solved problems and history
- 🎨 **Modern UI**: Clean interface built with TailwindCSS
- 🔒 **Privacy**: Anti-screen recording features and local data storage
- 🖥️ **Cross-Platform**: Windows and macOS support

## Screenshots

The application features a sleek, dark-themed interface with:
- Gradient header bar for dragging
- Language and difficulty selection
- Problem input area
- AI solution display with Monaco editor
- History sidebar for previously solved problems

## Prerequisites

- Node.js 16+ and npm
- OpenAI API key
- Windows 10+ or macOS 10.14+

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd interview-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_actual_api_key_here
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

## Usage

### Starting the Application

- **Development mode**: `npm run dev` (starts React dev server + backend + Electron)
- **Production mode**: `npm run build && npm start`

### Keyboard Shortcuts

- **Ctrl+Space**: Toggle overlay visibility
- **Ctrl+Shift+Q**: Quit application

### Using the App

1. **Select Language**: Choose from JavaScript, Python, Java, or C++
2. **Set Difficulty**: Easy, Medium, or Hard
3. **Describe Problem**: Enter your coding problem in the text area
4. **Ask AI**: Click "Ask AI" to get a solution from GPT-4
5. **View Solution**: The AI response appears in the Monaco editor
6. **Access History**: Click "History" to view previously solved problems

### Window Controls

- **Drag**: Click and drag the header bar to move the window
- **Minimize**: Click the minus button to hide the window
- **Resize**: Drag the window edges to resize

## Project Structure

```
interview-assistant/
├── electron/                 # Electron main process
│   ├── main.js             # Main window and app logic
│   └── preload.js          # Secure IPC communication
├── backend/                 # Express.js backend
│   └── server.js           # API server and database
├── src/                    # React frontend
│   ├── App.js             # Main application component
│   ├── index.js           # React entry point
│   └── index.css          # Styles and TailwindCSS
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # TailwindCSS configuration
└── README.md               # This file
```

## API Endpoints

- `POST /api/solve` - Submit problem to AI
- `GET /api/problems` - Get solved problems
- `GET /api/problems/:id` - Get specific problem
- `DELETE /api/problems/:id` - Delete problem
- `GET /api/stats` - Get application statistics

## Database Schema

The SQLite database stores:
- **solved_problems**: Problem text, AI solution, language, difficulty, timestamp
- **settings**: Application configuration

## Building for Production

1. **Build React app**
   ```bash
   npm run build
   ```

2. **Package with Electron**
   ```bash
   npm run pack
   ```

3. **Create distributable**
   ```bash
   npm run dist
   ```

## Development

### Adding New Languages

1. Add language to `languages` array in `src/App.js`
2. Add language-specific prompt in `backend/server.js`
3. Update Monaco editor language support if needed

### Customizing the UI

- Modify `src/index.css` for custom styles
- Update `tailwind.config.js` for theme changes
- Edit component styles in `src/App.js`

## Troubleshooting

### Common Issues

1. **Backend not starting**: Check if port 3001 is available
2. **AI not responding**: Verify OpenAI API key in `.env`
3. **Window not draggable**: Ensure you're clicking the header bar
4. **Database errors**: Check file permissions for SQLite database

### Debug Mode

Enable developer tools in development mode:
```bash
npm run dev
```

## Security Features

- **Context Isolation**: Secure IPC communication between main and renderer processes
- **Local Storage**: All data stored locally, no external data transmission
- **Anti-Recording**: Window transparency and opacity settings
- **Input Validation**: Server-side validation of all inputs

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Check the troubleshooting section
- Review the code comments
- Open an issue on GitHub

## Roadmap

- [ ] Support for more programming languages
- [ ] Custom problem templates
- [ ] Export solutions to various formats
- [ ] Integration with coding platforms
- [ ] Offline mode support
- [ ] Multi-window support
