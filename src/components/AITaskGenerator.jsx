import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Plus, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

function AITaskGenerator() {
  const { dispatch } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);

  const generateTasks = async () => {
    if (!goal.trim()) return;
    
    setLoading(true);
    try {
      // Mock AI task generation - replace with actual API call
      const taskTemplates = {
        'study': [
          'Create study schedule',
          'Gather study materials',
          'Review previous notes',
          'Practice with mock tests',
          'Take regular breaks'
        ],
        'project': [
          'Define project scope',
          'Break down into milestones',
          'Assign deadlines',
          'Gather required resources',
          'Set up project tracking'
        ],
        'fitness': [
          'Set fitness goals',
          'Create workout schedule',
          'Plan healthy meals',
          'Track daily progress',
          'Schedule rest days'
        ],
        'default': [
          'Break goal into smaller steps',
          'Set realistic deadlines',
          'Identify required resources',
          'Create action plan',
          'Schedule regular reviews'
        ]
      };

      const key = Object.keys(taskTemplates).find(k => 
        goal.toLowerCase().includes(k)
      ) || 'default';

      const tasks = taskTemplates[key];
      
      setTimeout(() => {
        tasks.forEach((taskTitle, index) => {
          setTimeout(() => {
            dispatch({
              type: 'ADD_TASK',
              payload: {
                id: Date.now() + index,
                title: taskTitle,
                description: `Generated for goal: ${goal}`,
                priority: 'medium',
                completed: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              }
            });
          }, index * 200);
        });
        
        setLoading(false);
        setGoal('');
        setIsOpen(false);
      }, 1000);
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
      >
        <Brain className="h-4 w-4 mr-2" />
        AI Task Generator
      </button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                AI Task Generator
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Describe your goal:
                </label>
                <textarea
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="e.g., Plan a study schedule for exams, Start a fitness routine, Complete a project..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={generateTasks}
                  disabled={loading || !goal.trim()}
                  className="flex-1 flex items-center justify-center px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Generate Tasks
                    </>
                  )}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}

export default AITaskGenerator;