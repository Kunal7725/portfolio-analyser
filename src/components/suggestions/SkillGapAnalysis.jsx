import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock, TrendingUp, BookOpen } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardContent } from '../ui/Card';
import { SkillBadge } from '../ui/Badge';

const SkillGapAnalysis = ({ analysis }) => {
  const { criticalMissing = [], importantMissing = [], niceToHave = [] } = analysis;

  const skillCategories = [
    {
      title: 'Critical Skills Missing',
      description: 'Essential skills for your target role - prioritize learning these',
      skills: criticalMissing,
      icon: AlertTriangle,
      color: 'red',
      priority: 'critical'
    },
    {
      title: 'Important Skills Missing', 
      description: 'Valuable skills that will strengthen your profile',
      skills: importantMissing,
      icon: Clock,
      color: 'yellow',
      priority: 'important'
    },
    {
      title: 'Nice-to-Have Skills',
      description: 'Skills that can set you apart from other candidates',
      skills: niceToHave,
      icon: TrendingUp,
      color: 'blue',
      priority: 'nice-to-have'
    }
  ];

  const totalMissing = criticalMissing.length + importantMissing.length + niceToHave.length;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Skill Gap Analysis</h2>
        <p className="text-gray-600">
          Skills analysis based on current market demands for your target role
        </p>
      </div>

      {/* Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-600">{analysis.score}/15</div>
                <div className="text-sm text-gray-600">Skill Match Score</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-600">{criticalMissing.length}</div>
                <div className="text-sm text-gray-600">Critical Missing</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-600">{importantMissing.length}</div>
                <div className="text-sm text-gray-600">Important Missing</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">{niceToHave.length}</div>
                <div className="text-sm text-gray-600">Nice-to-Have</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Skill Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={categoryIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
          >
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                    category.color === 'red' ? 'bg-red-100 text-red-600' :
                    category.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-blue-100 text-blue-600'
                  }`}>
                    <category.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                    <p className="text-sm text-gray-600">{category.skills.length} skills</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{category.description}</p>
              </CardHeader>

              <CardContent>
                {category.skills.length > 0 ? (
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                        className="p-3 bg-gray-50 rounded-lg border-l-4 border-gray-300"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{skill.skill}</h4>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                              <span className="flex items-center">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                {skill.demand} demand
                              </span>
                              <span className="flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {skill.learningTime}
                              </span>
                            </div>
                          </div>
                          <SkillBadge
                            skill=""
                            priority={category.priority}
                            demand={skill.demand}
                            className="ml-2"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Great! No missing skills in this category.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Learning Resources */}
      {totalMissing > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>🎓 Recommended Learning Path</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Priority Order:</h4>
                  <ol className="space-y-2">
                    <li className="flex items-center text-sm">
                      <span className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-xs font-medium mr-3">1</span>
                      Focus on critical skills first (highest ROI)
                    </li>
                    <li className="flex items-center text-sm">
                      <span className="w-6 h-6 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center text-xs font-medium mr-3">2</span>
                      Add important skills to strengthen profile
                    </li>
                    <li className="flex items-center text-sm">
                      <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium mr-3">3</span>
                      Learn nice-to-have skills for differentiation
                    </li>
                  </ol>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Learning Resources:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• <strong>Coursera/Udemy:</strong> Structured courses with certificates</li>
                    <li>• <strong>YouTube:</strong> Free tutorials and crash courses</li>
                    <li>• <strong>Documentation:</strong> Official docs for technical skills</li>
                    <li>• <strong>Practice Projects:</strong> Build portfolio while learning</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Market Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>📊 Market Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600 mb-2">85%</div>
                <div className="text-sm text-gray-600">Job postings require these critical skills</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 mb-2">3-6</div>
                <div className="text-sm text-gray-600">Months to learn critical skills</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600 mb-2">40%</div>
                <div className="text-sm text-gray-600">Salary increase potential with full skill set</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default SkillGapAnalysis;