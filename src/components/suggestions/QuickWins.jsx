import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Clock, TrendingUp, CheckCircle } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardContent } from '../ui/Card';
import Badge from '../ui/Badge';

const QuickWins = ({ quickWins = [] }) => {
  const getEffortColor = (effort) => {
    switch (effort) {
      case 'low': return 'success';
      case 'medium': return 'warning';
      case 'high': return 'danger';
      default: return 'primary';
    }
  };

  const getEffortIcon = (effort) => {
    switch (effort) {
      case 'low': return <Zap className="w-4 h-4" />;
      case 'medium': return <Clock className="w-4 h-4" />;
      case 'high': return <TrendingUp className="w-4 h-4" />;
      default: return <CheckCircle className="w-4 h-4" />;
    }
  };

  const getPriorityOrder = (quickWins) => {
    const effortOrder = { low: 1, medium: 2, high: 3 };
    return [...quickWins].sort((a, b) => effortOrder[a.effort] - effortOrder[b.effort]);
  };

  const sortedQuickWins = getPriorityOrder(quickWins);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center">
          <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center mr-3">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <CardTitle>⚡ Quick Wins</CardTitle>
            <p className="text-sm text-gray-600">High-impact actions you can take right now</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {sortedQuickWins.length > 0 ? (
          <div className="space-y-4">
            {sortedQuickWins.map((win, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                        {index + 1}
                      </span>
                      <h4 className="font-medium text-gray-900">{win.action}</h4>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3 ml-9">{win.impact}</p>
                    
                    <div className="flex items-center space-x-3 ml-9">
                      <Badge 
                        variant={getEffortColor(win.effort)}
                        icon={getEffortIcon(win.effort)}
                        size="sm"
                        className="capitalize"
                      >
                        {win.effort} effort
                      </Badge>
                      <span className="text-xs text-gray-500 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {win.timeline}
                      </span>
                    </div>
                  </div>
                  
                  <div className="ml-4">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <h3 className="font-medium text-gray-900 mb-2">Excellent Profile!</h3>
            <p className="text-gray-600 text-sm">
              Your profile is already well-optimized. Keep updating it regularly with new achievements.
            </p>
          </div>
        )}

        {/* Implementation Tips */}
        {sortedQuickWins.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 pt-6 border-t border-gray-200"
          >
            <h4 className="font-medium text-gray-900 mb-3">💡 Implementation Tips:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h5 className="font-medium text-gray-800 mb-2">Priority Order:</h5>
                <ul className="space-y-1 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    Start with low-effort, high-impact actions
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                    Complete all actions within 1 week
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    Track your profile views after changes
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium text-gray-800 mb-2">Best Practices:</h5>
                <ul className="space-y-1 text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    Make changes during business hours
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
                    Update one section at a time
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                    Share updates to increase visibility
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
};

export default QuickWins;