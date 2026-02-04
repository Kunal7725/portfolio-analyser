import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Coffee, Github, Twitter, Linkedin } from 'lucide-react';

/**
 * Footer Component
 * Application footer with credits, links, and social media
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-3 font-display">
              LinkedIn Portfolio Analyzer
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              AI-powered career optimization tool to help professionals 
              enhance their LinkedIn profiles and boost their career prospects.
            </p>
            
            {/* Made with love */}
            <div className="flex items-center mt-4 text-sm text-gray-500">
              <span>Made with</span>
              <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" />
              <span>and</span>
              <Coffee className="w-4 h-4 mx-1 text-amber-600" />
              <span>by developers</span>
            </div>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#features" 
                  className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                >
                  Features
                </a>
              </li>
              <li>
                <a 
                  href="#how-it-works" 
                  className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a 
                  href="#privacy" 
                  className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a 
                  href="#terms" 
                  className="text-gray-600 hover:text-primary-600 transition-colors text-sm"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </motion.div>
          
          {/* Connect Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Connect
            </h4>
            <p className="text-gray-600 text-sm mb-4">
              Follow us for updates and career tips
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="https://github.com/your-username/linkedin-portfolio-analyzer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/your-handle"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/your-profile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-600 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            
            {/* Contact */}
            <div className="mt-4">
              <p className="text-sm text-gray-600">
                Questions or feedback?{' '}
                <a 
                  href="mailto:hello@portfolioanalyzer.com"
                  className="text-primary-600 hover:text-primary-700 transition-colors"
                >
                  Get in touch
                </a>
              </p>
            </div>
          </motion.div>
        </div>
        
        {/* Bottom Section */}
        <motion.div
          className="mt-8 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-sm text-gray-500">
            © {currentYear} LinkedIn Portfolio Analyzer. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <span className="text-xs text-gray-400">
              Powered by OpenAI GPT
            </span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-500">All systems operational</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

/**
 * Simple Footer Component
 * Minimal footer for specific pages
 */
export const SimpleFooter = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            © {currentYear} LinkedIn Portfolio Analyzer
          </p>
          <div className="flex items-center space-x-4 mt-2 sm:mt-0">
            <a 
              href="#privacy" 
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Privacy
            </a>
            <a 
              href="#terms" 
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;