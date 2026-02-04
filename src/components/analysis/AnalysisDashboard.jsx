import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Download, Share2, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';
import Card, { CardHeader, CardTitle, CardContent } from '../ui/Card';
import ScoreCard from './ScoreCard';
import HeadlineSuggestions from '../suggestions/HeadlineSuggestions';
import SkillGapAnalysis from '../suggestions/SkillGapAnalysis';
import ResumeTips from '../suggestions/ResumeTips';
import QuickWins from '../suggestions/QuickWins';
import ActionPlan from '../suggestions/ActionPlan';

const AnalysisDashboard = ({ results, onRestart }) => {
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Trigger confetti for good scores
    if (results.totalScore >= 70) {
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }, 1000);
    }
  }, [results.totalScore]);

  const tabs = [
    { id: 'overview', label: 'Overview', component: OverviewTab },
    { id: 'headlines', label: 'Headlines', component: HeadlinesTab },
    { id: 'skills', label: 'Skills', component: SkillsTab },
    { id: 'resume', label: 'Resume', component: ResumeTab },
    { id: 'action-plan', label: 'Action Plan', component: ActionPlanTab }
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || OverviewTab;

  return (
    <div className="max-w-7xl mx-auto py-8">
      {/* Header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Profile Analysis</h1>
        <p className="text-gray-600">Comprehensive insights to boost your career prospects</p>
      </motion.div>

      {/* Score Card */}
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <ScoreCard score={results.totalScore} />
      </motion.div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4 mb-8">
        <Button variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
          Download PDF
        </Button>
        <Button variant="secondary" leftIcon={<Share2 className="w-4 h-4" />}>
          Share Results
        </Button>
        <Button variant="ghost" onClick={onRestart} leftIcon={<RotateCcw className="w-4 h-4" />}>
          Analyze Another Profile
        </Button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <ActiveComponent results={results} />
      </motion.div>
    </div>
  );
};

// Tab Components
const OverviewTab = ({ results }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <div className="space-y-6">
      <ScoreBreakdown results={results} />
      <QuickWins quickWins={results.quickWins} />
    </div>
    <div>
      <OverallFeedback feedback={results.overallFeedback} />
    </div>
  </div>
);

const HeadlinesTab = ({ results }) => (
  <HeadlineSuggestions suggestions={results.headlineAnalysis.suggestions} />
);

const SkillsTab = ({ results }) => (
  <SkillGapAnalysis analysis={results.skillGapAnalysis} />
);

const ResumeTab = ({ results }) => (
  <div className="space-y-8">
    <ResumeTips tips={results.resumeTips} />
    <GitHubEvaluation evaluation={results.githubEvaluation} />
  </div>
);

const ActionPlanTab = ({ results }) => (
  <ActionPlan plan={results.actionPlan} />
);

// Helper Components
const ScoreBreakdown = ({ results }) => (
  <Card>
    <CardHeader>
      <CardTitle>Score Breakdown</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        {[
          { label: 'Profile Strength', score: results.profileStrength.score, max: 30 },
          { label: 'Headline Quality', score: results.headlineAnalysis.score, max: 20 },
          { label: 'Skill Match', score: results.skillGapAnalysis.score, max: 15 },
          { label: 'GitHub Portfolio', score: results.githubEvaluation.score, max: 15 },
          { label: 'Resume Quality', score: results.resumeTips.score, max: 10 },
          { label: 'Communication', score: results.communicationClarity.score, max: 10 }
        ].map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">{item.label}</span>
            <div className="flex items-center space-x-3">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-primary-600 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.score / item.max) * 100}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                />
              </div>
              <span className="text-sm font-semibold text-gray-900 w-12 text-right">
                {item.score}/{item.max}
              </span>
            </div>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

const OverallFeedback = ({ feedback }) => (
  <Card>
    <CardHeader>
      <CardTitle>Overall Assessment</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="prose prose-sm max-w-none">
        <p className="text-gray-700 leading-relaxed">{feedback}</p>
      </div>
    </CardContent>
  </Card>
);

const GitHubEvaluation = ({ evaluation }) => (
  <Card>
    <CardHeader>
      <CardTitle>GitHub Portfolio Evaluation</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium">GitHub Score</span>
          <span className="text-2xl font-bold text-primary-600">{evaluation.score}/15</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-primary-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(evaluation.score / 15) * 100}%` }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>
      
      <p className="text-gray-700 mb-4">{evaluation.analysis}</p>
      
      <div>
        <h4 className="font-medium text-gray-900 mb-2">Recommended Improvements:</h4>
        <ul className="space-y-1">
          {evaluation.improvements.map((improvement, index) => (
            <li key={index} className="text-sm text-gray-600 flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              {improvement}
            </li>
          ))}
        </ul>
      </div>
    </CardContent>
  </Card>
);

export default AnalysisDashboard;