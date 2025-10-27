import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import WeatherWidget from '../components/WeatherWidget';
import PomodoroTimer from '../components/PomodoroTimer';
import { FileText, CheckSquare, Calendar, TrendingUp } from 'lucide-react';

function Dashboard() {
  const { state } = useApp();

  const stats = [
    { label: 'Total Notes', value: state.notes.length, icon: FileText, color: 'blue' },
    { label: 'Active Tasks', value: state.tasks.filter(task => !task.completed).length, icon: CheckSquare, color: 'green' },
    { label: 'Completed Tasks', value: state.tasks.filter(task => task.completed).length, icon: TrendingUp, color: 'purple' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Dashboard
      </h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm"
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeatherWidget />
        <PomodoroTimer />
      </div>

      {/* AI Insights & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            AI Insights
          </h2>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
              <p className="text-blue-800 dark:text-blue-200">
                💡 You have {state.tasks.filter(t => !t.completed).length} pending tasks. Consider using the Pomodoro timer to stay focused!
              </p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-900 rounded-lg">
              <p className="text-green-800 dark:text-green-200">
                ✨ Great job! You've completed {state.tasks.filter(t => t.completed).length} tasks. Keep up the momentum!
              </p>
            </div>
            <div className="p-3 bg-purple-50 dark:bg-purple-900 rounded-lg">
              <p className="text-purple-800 dark:text-purple-200">
                🤖 Try the AI Assistant for personalized productivity tips and task suggestions.
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3">
            {state.notes.slice(0, 3).map((note) => (
              <div key={note.id} className="flex items-center space-x-3">
                <FileText className="h-4 w-4 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">{note.title}</span>
              </div>
            ))}
            {state.tasks.slice(0, 3).map((task) => (
              <div key={task.id} className="flex items-center space-x-3">
                <CheckSquare className="h-4 w-4 text-green-500" />
                <span className="text-gray-700 dark:text-gray-300">{task.title}</span>
              </div>
            ))}
            {state.notes.length === 0 && state.tasks.length === 0 && (
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                No recent activity. Start by creating a note or task!
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Dashboard;