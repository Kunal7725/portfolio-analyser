import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Star, Target, TrendingUp } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardContent } from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const HeadlineSuggestions = ({ suggestions }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'professional': return <Star className="w-4 h-4" />;
      case 'ats-optimized': return <Target className="w-4 h-4" />;
      case 'impact-focused': return <TrendingUp className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'professional': return 'primary';
      case 'ats-optimized': return 'success';
      case 'impact-focused': return 'warning';
      default: return 'primary';
    }
  };

  const getTypeDescription = (type) => {
    switch (type) {
      case 'professional': return 'Clean, role-focused, and keyword-rich';
      case 'ats-optimized': return 'Maximum recruiter visibility with trending keywords';
      case 'impact-focused': return 'Achievement-oriented and attention-grabbing';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Optimized Headlines</h2>
        <p className="text-gray-600">
          AI-generated headline variations tailored to boost your profile visibility
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {suggestions.map((suggestion, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card hover className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between mb-3">
                  <Badge 
                    variant={getTypeColor(suggestion.type)}
                    icon={getTypeIcon(suggestion.type)}
                    className="capitalize"
                  >
                    {suggestion.type.replace('-', ' ')}
                  </Badge>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary-600">
                      {suggestion.atsScore}/10
                    </div>
                    <div className="text-xs text-gray-500">ATS Score</div>
                  </div>
                </div>
                <CardTitle className="text-sm text-gray-600 mb-2">
                  {getTypeDescription(suggestion.type)}
                </CardTitle>
              </CardHeader>

              <CardContent>
                {/* Headline Text */}
                <div className="mb-4 p-4 bg-gray-50 rounded-lg border-l-4 border-primary-500">
                  <p className="text-gray-900 font-medium leading-relaxed">
                    "{suggestion.text}"
                  </p>
                </div>

                {/* Character Count */}
                <div className="mb-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Character count:</span>
                    <span className={`font-medium ${
                      suggestion.text.length <= 220 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {suggestion.text.length}/220
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                    <div
                      className={`h-1 rounded-full ${
                        suggestion.text.length <= 220 ? 'bg-green-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min((suggestion.text.length / 220) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Explanation */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Why this works:</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {suggestion.explanation}
                  </p>
                </div>

                {/* ATS Score Bar */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">ATS Compatibility</span>
                    <span className="text-sm font-bold text-primary-600">
                      {suggestion.atsScore}/10
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-primary h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(suggestion.atsScore / 10) * 100}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    />
                  </div>
                </div>

                {/* Copy Button */}
                <Button
                  variant={copiedIndex === index ? 'success' : 'primary'}
                  onClick={() => copyToClipboard(suggestion.text, index)}
                  leftIcon={copiedIndex === index ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  className="w-full"
                >
                  {copiedIndex === index ? 'Copied!' : 'Copy Headline'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Usage Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>💡 How to Use These Headlines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Best Practices:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Test different headlines to see which gets more profile views
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Update your headline regularly to stay current
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Include your target role and key skills
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Keep it under 220 characters for full visibility
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Pro Tips:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">💡</span>
                    Use pipe symbols (|) to separate different elements
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">💡</span>
                    Include numbers and achievements when possible
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">💡</span>
                    Add "Open to opportunities" if job searching
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">💡</span>
                    Avoid buzzwords like "guru" or "ninja"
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

export default HeadlineSuggestions;