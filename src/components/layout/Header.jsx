import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Sparkles, Github } from 'lucide-react';

/**
 * Header Component
 * Main application header with branding and navigation
 * 
 * @param {Object} props - Header properties
 * @param {boolean} props.showProgress - Show analysis progress
 * @param {number} props.progress - Progress percentage (0-100)
 */
const Header = ({ showProgress = false, progress = 0 }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <motion.div 
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-primary rounded-lg">
              <Linkedin className="w-6 h-6 text-white" />
            </div>
            
            <div>
              <h1 className="text-xl font-bold text-gray-900 font-display">
                Portfolio{' '}
                <span className="text-gradient-primary">Analyzer</span>
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                AI-Powered Career Optimization
              </p>
            </div>
          </motion.div>
          
          {/* Progress Bar (shown during analysis) */}
          {showProgress && (
            <motion.div 
              className="flex-1 max-w-md mx-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-primary-600 animate-pulse" />
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">Analyzing your profile...</span>
                    <span className="text-primary-600 font-medium">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-primary h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          
          {/* Right side actions */}
          <motion.div 
            className="flex items-center space-x-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* GitHub Link */}
            <a
              href="https://github.com/your-username/linkedin-portfolio-analyzer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="View on GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            
            {/* Version Badge */}
            <div className="hidden sm:flex items-center px-2 py-1 bg-gray-100 rounded-full">
              <span className="text-xs text-gray-600 font-medium">v1.0.0</span>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Gradient border at bottom */}
      <div className="h-0.5 bg-gradient-primary"></div>
    </header>
  );
};

/**
 * Simple Header Component
 * Minimal header for specific pages
 */
export const SimpleHeader = ({ title, subtitle }) => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl font-bold text-gray-900 font-display">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-gray-600">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </header>
  );
};

export default Header;