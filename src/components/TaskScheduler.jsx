import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  Plus, 
  Edit, 
  Trash2, 
  Clock, 
  Save, 
  X, 
  Bell,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const TaskScheduler = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [tasks, setTasks] = useState({});
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    time: '',
    notified: false
  });

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('scheduledTasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
    
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('scheduledTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Check for notifications every minute
  useEffect(() => {
    const checkNotifications = () => {
      const now = new Date();
      const today = now.toDateString();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      if (tasks[today]) {
        tasks[today].forEach((task, index) => {
          if (task.time === currentTime && !task.notified) {
            showNotification(task);
            // Mark as notified
            setTasks(prev => ({
              ...prev,
              [today]: prev[today].map((t, i) => 
                i === index ? { ...t, notified: true } : t
              )
            }));
          }
        });
      }
    };

    const interval = setInterval(checkNotifications, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [tasks]);

  const showNotification = (task) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(`Task Reminder: ${task.title}`, {
        body: task.description || 'You have a scheduled task',
        icon: '/favicon.ico'
      });
    } else {
      // Fallback to alert
      alert(`Task Reminder: ${task.title}\n${task.description || ''}`);
    }
  };

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const handleDateClick = (day) => {
    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(clickedDate);
  };

  const getDateString = (date) => {
    return date.toDateString();
  };

  const getTasksForDate = (dateString) => {
    return tasks[dateString] || [];
  };

  const addTask = () => {
    setEditingTask(null);
    setTaskForm({ title: '', description: '', time: '', notified: false });
    setShowTaskForm(true);
  };

  const editTask = (task, index) => {
    setEditingTask(index);
    setTaskForm(task);
    setShowTaskForm(true);
  };

  const saveTask = () => {
    if (!taskForm.title.trim() || !selectedDate) return;

    const dateString = getDateString(selectedDate);
    
    setTasks(prev => {
      const dateTasks = prev[dateString] || [];
      
      if (editingTask !== null) {
        // Edit existing task
        const updatedTasks = [...dateTasks];
        updatedTasks[editingTask] = { ...taskForm, notified: false };
        return { ...prev, [dateString]: updatedTasks };
      } else {
        // Add new task
        return {
          ...prev,
          [dateString]: [...dateTasks, { ...taskForm, id: Date.now(), notified: false }]
        };
      }
    });

    closeTaskForm();
  };

  const deleteTask = (index) => {
    if (!selectedDate) return;
    
    const dateString = getDateString(selectedDate);
    setTasks(prev => ({
      ...prev,
      [dateString]: prev[dateString].filter((_, i) => i !== index)
    }));
  };

  const closeTaskForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
    setTaskForm({ title: '', description: '', time: '', notified: false });
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <Calendar className="h-6 w-6 mr-2" />
          Task Scheduler
        </h2>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white min-w-[150px] text-center">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h3>
          <button
            onClick={() => navigateMonth(1)}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden">
            {/* Day headers */}
            <div className="grid grid-cols-7 bg-gray-100 dark:bg-gray-600">
              {dayNames.map(day => (
                <div key={day} className="p-3 text-center font-medium text-gray-700 dark:text-gray-300 text-sm">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7">
              {emptyDays.map(day => (
                <div key={`empty-${day}`} className="h-20 border-b border-r border-gray-200 dark:border-gray-600"></div>
              ))}
              
              {days.map(day => {
                const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                const dateString = getDateString(date);
                const dayTasks = getTasksForDate(dateString);
                const isToday = new Date().toDateString() === dateString;
                const isSelected = selectedDate && getDateString(selectedDate) === dateString;
                
                return (
                  <motion.div
                    key={day}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => handleDateClick(day)}
                    className={`h-20 border-b border-r border-gray-200 dark:border-gray-600 p-1 cursor-pointer transition-colors ${
                      isToday ? 'bg-blue-100 dark:bg-blue-900' : ''
                    } ${
                      isSelected ? 'bg-blue-200 dark:bg-blue-800' : 'hover:bg-gray-100 dark:hover:bg-gray-600'
                    }`}
                  >
                    <div className={`text-sm font-medium mb-1 ${
                      isToday ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
                    }`}>
                      {day}
                    </div>
                    
                    {dayTasks.length > 0 && (
                      <div className="space-y-1">
                        {dayTasks.slice(0, 2).map((task, index) => (
                          <div key={index} className="text-xs bg-blue-500 text-white px-1 py-0.5 rounded truncate">
                            {task.time && <Clock className="inline h-2 w-2 mr-1" />}
                            {task.title}
                          </div>
                        ))}
                        {dayTasks.length > 2 && (
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            +{dayTasks.length - 2} more
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Task Panel */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {selectedDate ? selectedDate.toLocaleDateString() : 'Select a date'}
            </h3>
            {selectedDate && (
              <button
                onClick={addTask}
                className="flex items-center px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Task
              </button>
            )}
          </div>

          {selectedDate && (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {getTasksForDate(getDateString(selectedDate)).map((task, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 dark:text-white">{task.title}</h4>
                      {task.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{task.description}</p>
                      )}
                      {task.time && (
                        <div className="flex items-center mt-2 text-sm text-blue-600 dark:text-blue-400">
                          <Clock className="h-3 w-3 mr-1" />
                          {task.time}
                        </div>
                      )}
                    </div>
                    <div className="flex space-x-1 ml-2">
                      <button
                        onClick={() => editTask(task, index)}
                        className="p-1 text-gray-400 hover:text-blue-500 transition-colors"
                      >
                        <Edit className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => deleteTask(index)}
                        className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {getTasksForDate(getDateString(selectedDate)).length === 0 && (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No tasks for this date. Click "Add Task" to create one.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Task Form Modal */}
      <AnimatePresence>
        {showTaskForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {editingTask !== null ? 'Edit Task' : 'Add New Task'}
                </h3>
                <button
                  onClick={closeTaskForm}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Task title *"
                  value={taskForm.title}
                  onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
                
                <textarea
                  placeholder="Description (optional)"
                  value={taskForm.description}
                  onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Reminder Time (optional)
                  </label>
                  <input
                    type="time"
                    value={taskForm.time}
                    onChange={(e) => setTaskForm({ ...taskForm, time: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={saveTask}
                    disabled={!taskForm.title.trim()}
                    className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {editingTask !== null ? 'Update' : 'Save'} Task
                  </button>
                  <button
                    onClick={closeTaskForm}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TaskScheduler;