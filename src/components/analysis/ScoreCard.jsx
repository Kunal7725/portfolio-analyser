import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const ScoreCard = ({ score }) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const increment = score / 50;
      const interval = setInterval(() => {
        current += increment;
        if (current >= score) {
          current = score;
          clearInterval(interval);
        }
        setAnimatedScore(Math.round(current));
      }, 20);
    }, 500);

    return () => clearTimeout(timer);
  }, [score]);

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreGradient = (score) => {
    if (score >= 80) return 'from-green-500 to-emerald-600';
    if (score >= 60) return 'from-yellow-500 to-orange-500';
    if (score >= 40) return 'from-orange-500 to-red-500';
    return 'from-red-500 to-red-600';
  };

  const getScoreMessage = (score) => {
    if (score >= 80) return { icon: Trophy, text: 'Excellent Profile!', desc: 'Your profile is highly optimized and ready to attract top opportunities.' };
    if (score >= 60) return { icon: TrendingUp, text: 'Good Profile', desc: 'Your profile is solid with room for strategic improvements.' };
    if (score >= 40) return { icon: AlertCircle, text: 'Needs Improvement', desc: 'Several areas need attention to maximize your profile\'s impact.' };
    return { icon: AlertCircle, text: 'Significant Work Needed', desc: 'Your profile needs substantial improvements to compete effectively.' };
  };

  const scoreInfo = getScoreMessage(score);
  const ScoreIcon = scoreInfo.icon;
  const circumference = 2 * Math.PI * 90;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-strong p-8"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between">
        {/* Score Circle */}
        <div className="relative mb-6 lg:mb-0">
          <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 200 200">
            {/* Background Circle */}
            <circle
              cx="100"
              cy="100"
              r="90"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200"
            />
            {/* Progress Circle */}
            <motion.circle
              cx="100"
              cy="100"
              r="90"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeLinecap="round"
              className={`bg-gradient-to-r ${getScoreGradient(score)}`}
              style={{
                strokeDasharray,
                strokeDashoffset
              }}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
          </svg>
          
          {/* Score Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="text-center"
            >
              <div className={`text-5xl font-bold ${getScoreColor(score)}`}>
                {animatedScore}
              </div>
              <div className="text-gray-500 text-lg font-medium">out of 100</div>
            </motion.div>
          </div>
        </div>

        {/* Score Details */}
        <div className="flex-1 lg:ml-12 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="flex items-center justify-center lg:justify-start mb-4">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getScoreGradient(score)} flex items-center justify-center mr-4`}>
                <ScoreIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{scoreInfo.text}</h3>
                <p className="text-gray-600">LinkedIn Profile Score</p>
              </div>
            </div>
            
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {scoreInfo.desc}
            </p>

            {/* Score Ranges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{Math.round((score / 100) * 10)}/10</div>
                <div className="text-sm text-gray-600">Recruiter Appeal</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">
                  {score >= 70 ? 'High' : score >= 50 ? 'Medium' : 'Low'}
                </div>
                <div className="text-sm text-gray-600">ATS Compatibility</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Progress Indicators */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="mt-8 pt-8 border-t border-gray-200"
      >
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-gray-600">0-39: Needs Work</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="text-gray-600">40-59: Fair</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-gray-600">60-79: Good</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-600">80-100: Excellent</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ScoreCard;