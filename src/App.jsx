import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Layout Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Container from './components/layout/Container';
import ErrorBoundary from './components/feedback/ErrorBoundary';

// Form Components
import InputForm from './components/form/InputForm';

// Analysis Components
import LoadingState from './components/feedback/LoadingState';
import AnalysisDashboard from './components/analysis/AnalysisDashboard';

// UI Components
import Button from './components/ui/Button';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from './components/ui/Card';

// Utils
import { analyzeProfile } from './utils/aiService';
import { useLocalStorage } from './hooks/useLocalStorage';
import { STORAGE_KEYS } from './config';

// Icons
import { 
  Sparkles, 
  Target, 
  Brain, 
  TrendingUp, 
  CheckCircle, 
  ArrowRight,
  Users,
  Award,
  Zap
} from 'lucide-react';

/**
 * Main App Component
 * Entry point for the LinkedIn Portfolio Analyzer application
 */
function App() {
  const [currentStep, setCurrentStep] = useState('landing'); // landing, form, analysis, results
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [analysisHistory, setAnalysisHistory] = useLocalStorage(STORAGE_KEYS.history, []);
  
  // Handle getting started
  const handleGetStarted = () => {
    setCurrentStep('form');
  };
  
  // Handle form submission
  const handleFormSubmit = async (formData) => {
    setCurrentStep('analysis');
    setAnalysisProgress(0);
    
    try {
      // Simulate progress while AI analyzes
      const progressInterval = setInterval(() => {
        setAnalysisProgress(prev => {
          const newProgress = prev + Math.random() * 12 + 3;
          return Math.min(newProgress, 95);
        });
      }, 800);
      
      // Get AI analysis
      const results = await analyzeProfile(formData);
      
      clearInterval(progressInterval);
      setAnalysisProgress(100);
      
      // Save to history
      const analysisRecord = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        profile: formData,
        results
      };
      
      setAnalysisHistory(prev => [analysisRecord, ...prev.slice(0, 4)]); // Keep last 5
      setAnalysisResults(results);
      
      setTimeout(() => {
        setCurrentStep('results');
      }, 1000);
      
    } catch (error) {
      console.error('Analysis failed:', error);
      // Still show results with fallback data
      setTimeout(() => {
        setCurrentStep('results');
      }, 2000);
    }
  };
  
  // Handle restart
  const handleRestart = () => {
    setCurrentStep('landing');
    setAnalysisProgress(0);
    setAnalysisResults(null);
  };
  
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header 
          showProgress={currentStep === 'analysis'} 
          progress={analysisProgress} 
        />
        
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {currentStep === 'landing' && (
              <LandingPage key="landing" onGetStarted={handleGetStarted} />
            )}
            {currentStep === 'form' && (
              <Container key="form">
                <InputForm onSubmit={handleFormSubmit} />
              </Container>
            )}
            {currentStep === 'analysis' && (
              <LoadingState key="analysis" progress={analysisProgress} />
            )}
            {currentStep === 'results' && analysisResults && (
              <Container key="results">
                <AnalysisDashboard results={analysisResults} onRestart={handleRestart} />
              </Container>
            )}
          </AnimatePresence>
        </main>
        
        <Footer />
      </div>
    </ErrorBoundary>
  );
}

/**
 * Landing Page Component
 * Hero section with features and call-to-action
 */
const LandingPage = ({ onGetStarted }) => {
  const features = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Profile Strength Analysis",
      description: "Get a comprehensive 30-point evaluation of your LinkedIn profile's effectiveness",
      points: "30 points"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI-Powered Headlines",
      description: "Receive 3 optimized headline variations tailored to your target role",
      points: "20 points"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Skill Gap Detection",
      description: "Identify missing technical and soft skills for your career goals",
      points: "15 points"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "GitHub Portfolio Review",
      description: "Evaluate your coding portfolio and repository quality",
      points: "15 points"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Resume Enhancement",
      description: "Transform weak bullet points into powerful STAR method statements",
      points: "10 points"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Communication Analysis",
      description: "Assess clarity, tone, and professionalism of your content",
      points: "10 points"
    }
  ];
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="bg-gradient-primary text-white py-20">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex justify-center mb-6">
                <div className="flex items-center space-x-2 bg-white bg-opacity-20 rounded-full px-4 py-2">
                  <Sparkles className="w-5 h-5" />
                  <span className="text-sm font-medium">AI-Powered Analysis</span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
                Optimize Your{' '}
                <span className="relative">
                  LinkedIn Profile
                  <motion.div
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-white bg-opacity-30 rounded"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
                Get personalized AI insights to boost your career prospects. 
                Analyze your profile, improve your headline, and identify skill gaps 
                in minutes, not hours.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button
                  size="xl"
                  variant="secondary"
                  onClick={onGetStarted}
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                  className="bg-white text-primary-600 hover:bg-gray-50 shadow-lg"
                >
                  Start Free Analysis
                </Button>
                
                <div className="flex items-center space-x-2 text-blue-100">
                  <CheckCircle className="w-5 h-5" />
                  <span>No signup required • Takes 3 minutes</span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-display">
              Complete Profile Analysis
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI evaluates 6 key areas of your LinkedIn profile to give you a 
              comprehensive score out of 100 points, plus actionable improvement suggestions.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <Card hover className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-lg">
                        {feature.icon}
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary-600">
                          {feature.points}
                        </div>
                        <div className="text-xs text-gray-500">max score</div>
                      </div>
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <div className="max-w-3xl mx-auto">
              <Zap className="w-16 h-16 text-primary-600 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-display">
                Ready to Boost Your Career?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Join thousands of professionals who have optimized their LinkedIn profiles 
                and landed their dream jobs. Get your personalized analysis in under 3 minutes.
              </p>
              
              <Button
                size="xl"
                onClick={onGetStarted}
                rightIcon={<ArrowRight className="w-5 h-5" />}
                className="shadow-lg"
              >
                Analyze My Profile Now
              </Button>
              
              <div className="mt-8 flex items-center justify-center space-x-8 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>100% Free</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>No Email Required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Instant Results</span>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </motion.div>
  );
};



export default App;