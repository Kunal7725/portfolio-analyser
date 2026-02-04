import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Target, TrendingUp, CheckCircle } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardContent } from '../ui/Card';
import Badge from '../ui/Badge';

const ResumeTips = ({ tips }) => {
  const { improvements = [] } = tips;

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'success';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'primary';
    }
  };

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'high': return <Target className="w-4 h-4" />;
      case 'medium': return <TrendingUp className="w-4 h-4" />;
      case 'low': return <CheckCircle className="w-4 h-4" />;
      default: return <CheckCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Resume Enhancement</h2>
        <p className="text-gray-600">
          Transform weak bullet points into powerful STAR method statements
        </p>
      </div>

      {/* Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Resume Quality Score</h3>
                <p className="text-gray-600">Based on STAR method and quantifiable achievements</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary-600">{tips.score}/10</div>
                <div className="text-sm text-gray-500">Current Score</div>
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-gradient-primary h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(tips.score / 10) * 100}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Improvements */}
      {improvements.length > 0 ? (
        <div className="space-y-6">
          {improvements.map((improvement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Improvement #{index + 1}</CardTitle>
                    <Badge 
                      variant={getImpactColor(improvement.impact)}
                      icon={getImpactIcon(improvement.impact)}
                      className="capitalize"
                    >
                      {improvement.impact} Impact
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Before */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                        <span className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-sm font-medium mr-2">
                          ✗
                        </span>
                        Before (Weak)
                      </h4>
                      <div className="p-4 bg-red-50 border-l-4 border-red-400 rounded-r-lg">
                        <p className="text-gray-700 italic">"{improvement.original}"</p>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex justify-center">
                      <div className="flex items-center space-x-2 text-primary-600">
                        <ArrowRight className="w-6 h-6" />
                        <span className="text-sm font-medium">STAR Method Applied</span>
                        <ArrowRight className="w-6 h-6" />
                      </div>
                    </div>

                    {/* After */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                        <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-medium mr-2">
                          ✓
                        </span>
                        After (Strong)
                      </h4>
                      <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded-r-lg">
                        <p className="text-gray-700 font-medium">"{improvement.improved}"</p>
                      </div>
                    </div>

                    {/* Explanation */}
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Why this works:</h4>
                      <p className="text-blue-800 text-sm">{improvement.explanation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <CardContent className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Great Job!</h3>
              <p className="text-gray-600">
                No specific resume improvements needed. Your bullet points are already well-structured.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* STAR Method Guide */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>⭐ STAR Method Framework</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">The STAR Framework:</h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                      S
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Situation</div>
                      <div className="text-sm text-gray-600">Context and background</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                      T
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Task</div>
                      <div className="text-sm text-gray-600">What needed to be done</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                      A
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Action</div>
                      <div className="text-sm text-gray-600">What you specifically did</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                      R
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Result</div>
                      <div className="text-sm text-gray-600">Quantifiable outcome</div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Power Words to Use:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Achieved', 'Improved', 'Increased', 'Reduced',
                    'Developed', 'Led', 'Managed', 'Created',
                    'Optimized', 'Streamlined', 'Implemented', 'Delivered'
                  ].map((word, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm text-center"
                    >
                      {word}
                    </span>
                  ))}
                </div>
                <div className="mt-4">
                  <h5 className="font-medium text-gray-900 mb-2">Include Numbers:</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Percentages (improved by 25%)</li>
                    <li>• Dollar amounts ($50K cost savings)</li>
                    <li>• Time periods (reduced from 5 to 2 days)</li>
                    <li>• Team sizes (led team of 8 people)</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default ResumeTips;