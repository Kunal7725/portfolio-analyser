import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronDown, ChevronRight, CheckCircle, Clock, Target } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardContent } from '../ui/Card';
import Button from '../ui/Button';

const ActionPlan = ({ plan }) => {
  const [expandedWeeks, setExpandedWeeks] = useState({ week1: true });
  const [completedTasks, setCompletedTasks] = useState({});

  const toggleWeek = (week) => {
    setExpandedWeeks(prev => ({
      ...prev,
      [week]: !prev[week]
    }));
  };

  const toggleTask = (week, taskIndex) => {
    const taskId = `${week}-${taskIndex}`;
    setCompletedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  const weeks = [
    { key: 'week1', title: 'Week 1', subtitle: 'Foundation & Quick Wins', color: 'green' },
    { key: 'week2', title: 'Week 2', subtitle: 'Content Enhancement', color: 'blue' },
    { key: 'week3', title: 'Week 3', subtitle: 'Skill Development', color: 'purple' },
    { key: 'week4', title: 'Week 4', subtitle: 'Networking & Applications', color: 'orange' }
  ];

  const getColorClasses = (color, variant = 'bg') => {
    const colors = {
      green: {
        bg: 'bg-green-100',
        text: 'text-green-800',
        border: 'border-green-300',
        icon: 'text-green-600'
      },
      blue: {
        bg: 'bg-blue-100',
        text: 'text-blue-800', 
        border: 'border-blue-300',
        icon: 'text-blue-600'
      },
      purple: {
        bg: 'bg-purple-100',
        text: 'text-purple-800',
        border: 'border-purple-300',
        icon: 'text-purple-600'
      },
      orange: {
        bg: 'bg-orange-100',
        text: 'text-orange-800',
        border: 'border-orange-300',
        icon: 'text-orange-600'
      }
    };
    return colors[color] || colors.green;
  };

  const calculateProgress = () => {
    const totalTasks = Object.values(plan).flat().length;
    const completedCount = Object.values(completedTasks).filter(Boolean).length;
    return totalTasks > 0 ? (completedCount / totalTasks) * 100 : 0;
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">30-Day Action Plan</h2>
        <p className="text-gray-600">
          Your personalized roadmap to LinkedIn profile optimization
        </p>
      </div>

      {/* Progress Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Overall Progress</h3>
                <p className="text-gray-600">Track your completion across all weeks</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary-600">
                  {Math.round(calculateProgress())}%
                </div>
                <div className="text-sm text-gray-500">Complete</div>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div
                className="bg-gradient-primary h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${calculateProgress()}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Weekly Plans */}
      <div className="space-y-4">
        {weeks.map((week, weekIndex) => {
          const tasks = plan[week.key] || [];
          const isExpanded = expandedWeeks[week.key];
          const colorClasses = getColorClasses(week.color);
          const completedTasksInWeek = tasks.filter((_, taskIndex) => 
            completedTasks[`${week.key}-${taskIndex}`]
          ).length;

          return (
            <motion.div
              key={week.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: weekIndex * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <button
                    onClick={() => toggleWeek(week.key)}
                    className="w-full flex items-center justify-between text-left hover:bg-gray-50 -m-2 p-2 rounded-lg transition-colors"
                  >
                    <div className="flex items-center">
                      <div className={`w-12 h-12 ${colorClasses.bg} ${colorClasses.text} rounded-lg flex items-center justify-center mr-4`}>
                        <Calendar className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{week.title}</CardTitle>
                        <p className="text-gray-600">{week.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">
                          {completedTasksInWeek}/{tasks.length} tasks
                        </div>
                        <div className="text-xs text-gray-500">
                          {tasks.length > 0 ? Math.round((completedTasksInWeek / tasks.length) * 100) : 0}% complete
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>
                </CardHeader>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <CardContent>
                        {tasks.length > 0 ? (
                          <div className="space-y-3">
                            {tasks.map((task, taskIndex) => {
                              const taskId = `${week.key}-${taskIndex}`;
                              const isCompleted = completedTasks[taskId];

                              return (
                                <motion.div
                                  key={taskIndex}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.3, delay: taskIndex * 0.05 }}
                                  className={`flex items-start p-3 rounded-lg border-2 transition-all ${
                                    isCompleted 
                                      ? 'bg-green-50 border-green-200' 
                                      : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                                  }`}
                                >
                                  <button
                                    onClick={() => toggleTask(week.key, taskIndex)}
                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 mt-0.5 transition-colors ${
                                      isCompleted
                                        ? 'bg-green-500 border-green-500 text-white'
                                        : 'border-gray-300 hover:border-green-400'
                                    }`}
                                  >
                                    {isCompleted && <CheckCircle className="w-3 h-3" />}
                                  </button>
                                  
                                  <div className="flex-1">
                                    <p className={`font-medium ${
                                      isCompleted ? 'text-green-800 line-through' : 'text-gray-900'
                                    }`}>
                                      {task}
                                    </p>
                                  </div>
                                  
                                  <div className={`ml-3 ${colorClasses.icon}`}>
                                    {weekIndex === 0 && <Target className="w-4 h-4" />}
                                    {weekIndex === 1 && <Clock className="w-4 h-4" />}
                                    {weekIndex === 2 && <Target className="w-4 h-4" />}
                                    {weekIndex === 3 && <CheckCircle className="w-4 h-4" />}
                                  </div>
                                </motion.div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="text-center py-8 text-gray-500">
                            <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p>No specific tasks for this week.</p>
                          </div>
                        )}
                      </CardContent>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex justify-center space-x-4"
      >
        <Button variant="secondary">
          Download Plan as PDF
        </Button>
        <Button variant="ghost">
          Set Calendar Reminders
        </Button>
      </motion.div>

      {/* Success Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>🎯 Success Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Stay Consistent:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Dedicate 30 minutes daily to profile improvement
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Complete tasks in the suggested order
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Track your progress weekly
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Maximize Impact:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <Target className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                    Share updates to increase visibility
                  </li>
                  <li className="flex items-start">
                    <Target className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                    Engage with your network regularly
                  </li>
                  <li className="flex items-start">
                    <Target className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                    Monitor profile analytics for improvements
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default ActionPlan;