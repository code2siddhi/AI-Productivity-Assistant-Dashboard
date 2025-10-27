# AI Productivity Assistant Dashboard

A modern, responsive productivity dashboard built with React, featuring notes management, task tracking, Pomodoro timer, calendar view, and weather integration.

## Features

### Core Productivity Features
- 📝 **Notes App**: Create, edit, and delete notes with rich text support
- ✅ **To-Do List**: Add, edit, and mark tasks as complete with priority levels
- ⏳ **Pomodoro Timer**: Customizable focus and break intervals with visual progress
- 📅 **Calendar View**: Monthly overview of tasks and notes
- 🌤️ **Weather Widget**: Live weather display with OpenWeatherMap API
- 🌗 **Dark/Light Mode**: Theme toggle with localStorage persistence
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile

### 🤖 AI-Powered Features
- **AI Assistant Chatbox**: Interactive AI bot that can:
  - Summarize your notes and to-do lists
  - Suggest daily plans based on tasks and deadlines
  - Generate motivational messages and productivity tips
  - Respond to natural language queries like "What are my pending tasks?"
- **AI Note Summarizer**: One-click AI summarization for long notes
- **AI Task Generator**: Generate task lists from goals using natural language
- **Smart Insights**: AI-powered productivity insights on the dashboard

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Context + useReducer
- **Data Persistence**: localStorage

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx      # Main layout wrapper
│   ├── Sidebar.jsx     # Navigation sidebar
│   ├── Navbar.jsx      # Top navigation bar
│   ├── WeatherWidget.jsx
│   └── PomodoroTimer.jsx
├── pages/              # Route components
│   ├── Dashboard.jsx   # Main dashboard
│   ├── Notes.jsx       # Notes management
│   ├── Tasks.jsx       # Task management
│   ├── Calendar.jsx    # Calendar view
│   └── Settings.jsx    # App settings
├── context/            # Global state management
│   └── AppContext.jsx  # Main app context
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
└── App.jsx            # Main app component
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd "AI project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Usage

### Navigation
- Use the sidebar to navigate between different modules
- Dashboard provides an overview of all your data
- Each module has its own dedicated page

### Notes
- Click "New Note" to create a note
- Edit notes by clicking the edit icon
- Delete notes with the trash icon
- Notes are automatically saved to localStorage

### Tasks
- Add tasks with title, description, and priority
- Mark tasks as complete by clicking the checkbox
- Edit or delete tasks using the action buttons
- Filter tasks by completion status

### Pomodoro Timer
- Default: 25-minute focus, 5-minute break
- Customize intervals in Settings
- Visual progress indicator with animations
- Auto-switches between focus and break modes

### Calendar
- Monthly view of all notes and tasks
- Navigate between months using arrow buttons
- Items are displayed on their creation date
- Color-coded: blue for notes, green for tasks

### Settings
- Toggle between light and dark themes
- Customize Pomodoro timer intervals
- Export/import data as JSON
- View usage statistics
- Clear all data option

## Customization

### Setting Up API Keys

1. **Copy environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Add your API keys to `.env`:**
   ```bash
   REACT_APP_OPENAI_API_KEY=your-openai-key
   REACT_APP_GEMINI_API_KEY=your-gemini-key  
   REACT_APP_WEATHER_API_KEY=your-weather-key
   ```

3. **Get API keys from:**
   - OpenAI: https://platform.openai.com/api-keys
   - Google Gemini: https://makersuite.google.com/app/apikey
   - OpenWeatherMap: https://openweathermap.org/api

### AI Integration
The app includes mock AI responses that work without API keys. To enable real AI:

```javascript
// In src/utils/aiApi.js - replace mock responses with actual API calls
import { callOpenAI, callGemini } from '../utils/aiApi';

// Use in components
const response = await callOpenAI(userMessage, contextData);
```

### Styling
- Modify `tailwind.config.js` for custom colors and themes
- Update component styles in individual files
- Add custom CSS in `src/index.css`

### State Management
- Extend the context in `AppContext.jsx`
- Add new actions to the reducer
- Create custom hooks in the `hooks/` directory

## Features in Detail

### Responsive Design
- Mobile-first approach
- Collapsible sidebar on small screens
- Adaptive grid layouts
- Touch-friendly interactions

### Data Persistence
- All data stored in localStorage
- Automatic save on every change
- Export/import functionality for backups
- Theme preference persistence

### Animations
- Smooth page transitions with Framer Motion
- Loading states and micro-interactions
- Hover effects and button animations
- Progress indicators

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## AI Features in Detail

### AI Assistant
- **Floating chat interface** with smooth animations
- **Context-aware responses** based on your notes and tasks
- **Natural language processing** for productivity queries
- **Motivational coaching** and productivity tips

### AI Note Summarizer
- **One-click summarization** of long notes
- **Key point extraction** from detailed content
- **Automatic appending** of summaries to notes

### AI Task Generator
- **Goal-to-tasks conversion** using natural language
- **Smart task breakdown** for complex projects
- **Priority assignment** and deadline suggestions
- **Template-based generation** for common goals

## Future Enhancements

- [ ] Advanced AI conversation memory
- [ ] Voice-to-text note creation
- [ ] AI-powered task prioritization
- [ ] Smart deadline predictions
- [ ] Habit tracking with AI insights
- [ ] Team collaboration features
- [ ] Mobile app version
- [ ] Offline AI capabilities