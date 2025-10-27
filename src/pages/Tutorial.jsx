import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { 
  ChevronRight, 
  ChevronLeft, 
  FileText, 
  CheckSquare, 
  Timer, 
  Calendar, 
  Cloud, 
  Bot,
  Sparkles,
  Brain,
  Settings
} from 'lucide-react';

const tutorialSteps = [
  {
    title: 'Welcome to AI Productivity Dashboard',
    icon: Brain,
    content: 'Your all-in-one productivity platform with AI-powered features to boost your efficiency.',
    features: ['Smart task management', 'AI-powered insights', 'Seamless organization']
  },
  {
    title: 'Notes Management',
    icon: FileText,
    content: 'Create, edit, and organize your notes with AI summarization.',
    features: [
      'Click "New Note" to create notes',
      'Use AI Summary button for long notes',
      'Edit/delete with action buttons',
      'Auto-save to localStorage'
    ]
  },
  {
    title: 'Smart Task Management',
    icon: CheckSquare,
    content: 'Manage tasks with priorities and AI-generated suggestions.',
    features: [
      'Add tasks with priority levels',
      'Mark complete with checkboxes',
      'Use AI Task Generator for goals',
      'Filter by completion status'
    ]
  },
  {
    title: 'Pomodoro Timer',
    icon: Timer,
    content: 'Stay focused with customizable work and break intervals.',
    features: [
      'Default: 25min focus, 5min break',
      'Circular progress indicator',
      'Auto-switch between modes',
      'Customize in Settings'
    ]
  },
  {
    title: 'Calendar Overview',
    icon: Calendar,
    content: 'Monthly view of all your notes and tasks.',
    features: [
      'Navigate between months',
      'Color-coded items',
      'Today highlighting',
      'Quick activity overview'
    ]
  },
  {
    title: 'Weather & Insights',
    icon: Cloud,
    content: 'Live weather updates and AI-powered productivity insights.',
    features: [
      'Real-time weather data',
      'Smart productivity tips',
      'Progress tracking',
      'Motivational messages'
    ]
  },
  {
    title: 'AI Assistant',
    icon: Bot,
    content: 'Your personal AI helper for productivity questions and guidance.',
    features: [
      'Click the chat button (bottom-right)',
      'Ask about pending tasks',
      'Get daily planning suggestions',
      'Receive motivational tips'
    ]
  },
  {
    title: 'Settings & Customization',
    icon: Settings,
    content: 'Personalize your experience and manage your data.',
    features: [
      'Toggle dark/light theme',
      'Customize Pomodoro intervals',
      'Export/import data',
      'View usage statistics'
    ]
  }
];

function Tutorial() {
  const { dispatch } = useApp();
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      dispatch({ type: 'COMPLETE_TUTORIAL' });
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const skipTutorial = () => {
    dispatch({ type: 'COMPLETE_TUTORIAL' });
  };

  const step = tutorialSteps[currentStep];
  const IconComponent = step.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-2xl"
      >
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-full">
              <IconComponent className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {step.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {step.content}
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {step.features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <Sparkles className="h-5 w-5 text-blue-500 flex-shrink-0" />
              <span className="text-gray-700 dark:text-gray-300">{feature}</span>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            {tutorialSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentStep 
                    ? 'bg-blue-600' 
                    : index < currentStep 
                      ? 'bg-blue-300' 
                      : 'bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>

          <div className="flex space-x-3">
            <button
              onClick={skipTutorial}
              className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
            >
              Skip Tutorial
            </button>
            
            {currentStep > 0 && (
              <button
                onClick={prevStep}
                className="flex items-center px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </button>
            )}
            
            <button
              onClick={nextStep}
              className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {currentStep === tutorialSteps.length - 1 ? 'Get Started' : 'Next'}
              {currentStep < tutorialSteps.length - 1 && <ChevronRight className="h-4 w-4 ml-1" />}
            </button>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Step {currentStep + 1} of {tutorialSteps.length}
        </div>
      </motion.div>
    </div>
  );
}

export default Tutorial;