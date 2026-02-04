import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Target, TrendingUp } from 'lucide-react';

const LoadingState = ({ progress = 0 }) => {
  const steps = [
    { icon: Target, text: "Reading your profile...", threshold: 0 },
    { icon: Brain, text: "Analyzing headline quality...", threshold: 20 },
    { icon: TrendingUp, text: "Checking skill gaps...", threshold: 40 },
    { icon: Sparkles, text: "Evaluating GitHub portfolio...", threshold: 60 },
    { icon: Brain, text: "Generating AI suggestions...", threshold: 80 },
    { icon: Target, text: "Finalizing recommendations...", threshold: 95 }
  ];

  const currentStep = steps.find((step, index) => {
    const nextStep = steps[index + 1];
    return progress >= step.threshold && (!nextStep || progress < nextStep.threshold);
  }) || steps[steps.length - 1];

  const CurrentIcon = currentStep.icon;

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center">
      <div className="text-center text-white max-w-md mx-auto px-6">
        {/* Animated Icon */}
        <motion.div
          className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-8"
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotate: { duration: 3, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity }
          }}
        >
          <CurrentIcon className="w-10 h-10" />
        </motion.div>

        {/* Main Title */}
        <motion.h2 
          className="text-3xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Analyzing Your Profile
        </motion.h2>

        {/* Current Step */}
        <motion.p 
          key={currentStep.text}
          className="text-xl text-blue-100 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {currentStep.text}
        </motion.p>

        {/* Progress Bar */}
        <div className="w-full bg-white bg-opacity-20 rounded-full h-3 mb-4">
          <motion.div
            className="bg-white h-3 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>

        {/* Progress Text */}
        <div className="flex justify-between items-center text-blue-100">
          <span>{Math.round(progress)}% complete</span>
          <span>~{Math.max(1, Math.ceil((100 - progress) / 25))} seconds remaining</span>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white bg-opacity-30 rounded-full"
              animate={{
                x: [0, 100, 0],
                y: [0, -100, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.5
              }}
              style={{
                left: `${10 + i * 15}%`,
                top: `${20 + i * 10}%`
              }}
            />
          ))}
        </div>

        {/* AI Insights Preview */}
        <motion.div 
          className="mt-12 p-4 bg-white bg-opacity-10 rounded-lg backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <p className="text-sm text-blue-100">
            🤖 Our AI is analyzing your profile against industry standards and 
            generating personalized recommendations to boost your career prospects.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingState;