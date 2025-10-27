import React from 'react';
import { motion } from 'framer-motion';
import TaskScheduler from '../components/TaskScheduler';

function Scheduler() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Task Scheduler
        </h1>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Click on any date to add tasks with reminders
        </div>
      </div>
      
      <TaskScheduler />
    </motion.div>
  );
}

export default Scheduler;