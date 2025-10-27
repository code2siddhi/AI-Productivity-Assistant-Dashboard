import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Bot, User, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

function AIAssistant() {
  const { state } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const generateAIResponse = async (userMessage) => {
    const msg = userMessage.toLowerCase();
    
    // Get scheduled tasks from localStorage
    const scheduledTasks = JSON.parse(localStorage.getItem('scheduledTasks') || '{}');
    const today = new Date().toDateString();
    const todayTasks = scheduledTasks[today] || [];
    
    // Website functionality responses
    if (msg.includes('how to') || msg.includes('help') || msg.includes('tutorial')) {
      if (msg.includes('note')) {
        return 'To create notes: Click "New Note" → Add title & content → Click "Save". Use the AI Summary button to summarize long notes. Edit/delete with the action buttons on each note card.';
      }
      if (msg.includes('task')) {
        return 'To manage tasks: Click "New Task" → Add title, description & priority → Save. Check the box to mark complete. Use "AI Task Generator" to create tasks from goals like "study for exams".';
      }
      if (msg.includes('timer') || msg.includes('pomodoro')) {
        return 'Pomodoro Timer: Default is 25min focus + 5min break. Click Play to start, Pause to stop, Reset to restart. Customize intervals in Settings. The circular progress shows time remaining.';
      }
      if (msg.includes('calendar')) {
        if (msg.includes('add') || msg.includes('create') || msg.includes('specific date')) {
          return 'To add a task to a specific date: 1) Go to Calendar page from sidebar 2) Click on the desired date 3) A popup form will appear 4) Enter task title, description & priority 5) Click "Save" 6) Task appears on that date in calendar view. You can also create tasks in the Tasks page - they\'ll show on their creation date in calendar.';
        }
        return 'Calendar View: Shows monthly overview of notes (blue) and tasks (green). Navigate with arrow buttons. Today is highlighted. Click any date to add tasks directly to that date.';
      }
      if (msg.includes('scheduler') || msg.includes('schedule')) {
        if (msg.includes('how') || msg.includes('use')) {
          return 'Task Scheduler: 1) Go to Scheduler page 2) Click any date on calendar 3) Add tasks with title, description & time 4) Set reminder time for notifications 5) Tasks show on calendar with time indicators 6) Get browser notifications at scheduled times.';
        }
        const taskCount = Object.keys(scheduledTasks).reduce((total, date) => total + scheduledTasks[date].length, 0);
        return `You have ${taskCount} scheduled tasks total. ${todayTasks.length} tasks for today. Use Scheduler to add time-based reminders and get notifications.`;
      }
      if (msg.includes('weather')) {
        return 'Weather Widget: Shows live weather data on Dashboard. Displays temperature, location, humidity and weather icon. Updates automatically.';
      }
      if (msg.includes('theme') || msg.includes('dark')) {
        return 'Theme Toggle: Click the sun/moon icon in top navbar to switch between light and dark mode. Your preference is saved automatically.';
      }
      if (msg.includes('setting')) {
        return 'Settings Page: Customize Pomodoro intervals, export/import data as JSON, view statistics, clear all data, and change theme preferences.';
      }
      return 'I can help with: Notes (create/edit/summarize), Tasks (add/complete/generate), Pomodoro Timer, Calendar view, Weather widget, Theme toggle, and Settings. What specific feature do you need help with?';
    }
    
    // Data-based responses
    if (msg.includes('notes') || msg.includes('note')) {
      const noteCount = state.notes.length;
      const recentNotes = state.notes.slice(-3).map(n => n.title).join(', ');
      return noteCount > 0 
        ? `You have ${noteCount} notes. Recent: ${recentNotes}. Use AI Summary to condense long notes or create new ones with the "New Note" button.`
        : 'You have no notes yet. Click "New Note" to create your first note. You can then use the AI Summary feature to condense long content.';
    }
    
    if (msg.includes('task') || msg.includes('todo')) {
      if (msg.includes('today') || msg.includes('scheduled')) {
        if (todayTasks.length > 0) {
          const taskList = todayTasks.map(t => `${t.time ? t.time + ' - ' : ''}${t.title}`).join(', ');
          return `Today's scheduled tasks (${todayTasks.length}): ${taskList}. ${todayTasks.filter(t => t.time).length > 0 ? 'You\'ll get notifications at scheduled times!' : ''}`;
        }
        return 'No scheduled tasks for today. Go to Scheduler to add time-based tasks with reminders.';
      }
      const totalTasks = state.tasks.length;
      const pendingTasks = state.tasks.filter(t => !t.completed).length;
      const completedTasks = state.tasks.filter(t => t.completed).length;
      const scheduledCount = Object.keys(scheduledTasks).reduce((total, date) => total + scheduledTasks[date].length, 0);
      return totalTasks > 0 || scheduledCount > 0
        ? `Regular tasks: ${totalTasks} total (${pendingTasks} pending, ${completedTasks} completed). Scheduled tasks: ${scheduledCount}. ${pendingTasks > 0 ? 'Focus on high-priority items first!' : 'Great progress!'}`
        : 'No tasks yet. Use "Tasks" for regular todos or "Scheduler" for time-based reminders.';
    }
    
    if (msg.includes('plan') || msg.includes('daily plan')) {
      const highPriorityTasks = state.tasks.filter(t => !t.completed && t.priority === 'high').length;
      const upcomingTasks = todayTasks.filter(t => t.time && t.time > new Date().toTimeString().slice(0, 5));
      let planText = `Daily Plan: ${highPriorityTasks > 0 ? `Start with ${highPriorityTasks} high-priority tasks. ` : ''}`;
      if (upcomingTasks.length > 0) {
        planText += `Upcoming scheduled: ${upcomingTasks.map(t => `${t.time} - ${t.title}`).join(', ')}. `;
      }
      planText += 'Use Pomodoro Timer (25min focus). Take breaks. Stay motivated!';
      return planText;
    }
    
    if (msg.includes('motivat') || msg.includes('encourage')) {
      const completedToday = state.tasks.filter(t => t.completed && 
        new Date(t.updatedAt).toDateString() === new Date().toDateString()).length;
      return completedToday > 0 
        ? `Amazing! You've completed ${completedToday} tasks today. Keep the momentum going! 🚀`
        : 'Every small step counts! Start with one task, use the Pomodoro timer, and celebrate progress. You\'ve got this! 💪';
    }
    
    if (msg.includes('feature') || msg.includes('what can')) {
      return 'Features: 📝 Smart Notes with AI Summary, ✅ Task Management with AI Generator, ⏱️ Pomodoro Timer, 📅 Calendar View, ⏰ Task Scheduler with Notifications, 🌤️ Weather Widget, 🌙 Dark/Light Mode, ⚙️ Settings & Data Export. Ask me about any feature!';
    }
    
    if (msg.includes('remind') || msg.includes('upcoming')) {
      const upcomingTasks = todayTasks.filter(t => t.time && t.time > new Date().toTimeString().slice(0, 5));
      if (upcomingTasks.length > 0) {
        return `Upcoming reminders today: ${upcomingTasks.map(t => `${t.time} - ${t.title}`).join(', ')}. You\'ll get browser notifications at these times!`;
      }
      return 'No upcoming reminders for today. Use the Scheduler to add time-based tasks with notifications.';
    }
    
    if (msg.includes('notification') || msg.includes('alert')) {
      return 'Notifications: Go to Scheduler → Add tasks with specific times → Get browser notifications when time arrives. Make sure to allow notifications in your browser settings!';
    }
    
    return 'I\'m your AI productivity assistant! Ask me: "Show today\'s tasks", "What are my upcoming reminders?", "How to use scheduler?", "Daily plan suggestions", "Help with features", or "What notifications do I have?"';
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await generateAIResponse(input);
      const aiMessage = { id: Date.now() + 1, text: response, sender: 'ai' };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = { id: Date.now() + 1, text: 'Sorry, I encountered an error. Please try again.', sender: 'ai' };
      setMessages(prev => [...prev, errorMessage]);
    }
    setLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition-colors z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-20 right-6 w-80 h-96 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 flex flex-col z-50"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <Bot className="h-5 w-5 text-blue-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">AI Assistant</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 && (
                <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
                  Hi! I can help you with tasks, notes, and productivity tips. Ask me anything!
                </div>
              )}
              
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[80%] ${
                    message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    <div className={`p-2 rounded-full ${
                      message.sender === 'user' 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                    }`}>
                      {message.sender === 'user' ? <User className="h-3 w-3" /> : <Bot className="h-3 w-3" />}
                    </div>
                    <div className={`p-3 rounded-lg text-sm ${
                      message.sender === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                    }`}>
                      {message.text}
                    </div>
                  </div>
                </div>
              ))}
              
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default AIAssistant;