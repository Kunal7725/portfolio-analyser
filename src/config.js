/**
 * Application Configuration
 * Centralized configuration for the LinkedIn Portfolio Analyzer
 */

// OpenAI Configuration
export const AI_CONFIG = {
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  model: import.meta.env.VITE_OPENAI_MODEL || 'gpt-3.5-turbo',
  maxTokens: parseInt(import.meta.env.VITE_OPENAI_MAX_TOKENS) || 2000,
  temperature: parseFloat(import.meta.env.VITE_OPENAI_TEMPERATURE) || 0.7,
  timeout: 30000, // 30 seconds
  maxRetries: 3,
  retryDelay: 1000, // Start with 1 second, exponential backoff
};

// App Configuration
export const APP_CONFIG = {
  name: import.meta.env.VITE_APP_NAME || 'LinkedIn Portfolio Analyzer',
  version: import.meta.env.VITE_APP_VERSION || '1.0.0',
  enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
  debugMode: import.meta.env.VITE_DEBUG_MODE === 'true',
  mockAIResponses: import.meta.env.VITE_MOCK_AI_RESPONSES === 'true',
};

// Scoring Configuration
export const SCORING_CONFIG = {
  maxScores: {
    profileStrength: 30,
    headline: 20,
    skillGap: 15,
    github: 15,
    resume: 10,
    communication: 10,
  },
  totalMaxScore: 100,
  
  // Score thresholds for color coding
  thresholds: {
    excellent: 80,
    good: 60,
    fair: 40,
    poor: 0,
  },
};

// Form Configuration
export const FORM_CONFIG = {
  characterLimits: {
    headline: 220,
    about: 2600,
    experience: 1000,
    resume: 2000,
    githubProjects: 500,
  },
  
  minimumRequirements: {
    skills: 5,
    experienceLength: 100,
  },
  
  autoSaveInterval: 30000, // 30 seconds
};

// Job Roles Configuration
export const JOB_ROLES = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'MERN Stack Developer',
  'Java Developer',
  'Data Analyst',
  'DevOps Engineer',
  'Other'
];

// Storage Keys
export const STORAGE_KEYS = {
  draft: 'lpa_draft',
  history: 'lpa_history',
  preferences: 'lpa_preferences',
  lastAnalysis: 'lpa_last_analysis',
};

// API Endpoints (if needed for future backend integration)
export const API_ENDPOINTS = {
  analyze: '/api/analyze',
  feedback: '/api/feedback',
  export: '/api/export',
};

// Animation Durations (in milliseconds)
export const ANIMATION_DURATIONS = {
  fast: 200,
  normal: 300,
  slow: 500,
  scoreReveal: 1000,
  confetti: 3000,
};

// Validation Rules
export const VALIDATION_RULES = {
  headline: {
    minLength: 10,
    maxLength: 220,
    required: true,
  },
  about: {
    minLength: 50,
    maxLength: 2600,
    required: true,
  },
  skills: {
    minCount: 5,
    maxCount: 50,
    required: true,
  },
  experience: {
    minLength: 100,
    maxLength: 1000,
    required: true,
  },
};

// Default values for development/testing
export const DEFAULT_VALUES = {
  targetRole: 'Frontend Developer',
  headline: '',
  about: '',
  skills: [],
  experience: '',
  github: {
    repos: 0,
    techStack: '',
    projects: '',
  },
  resume: '',
};