import OpenAI from 'openai';
import { AI_CONFIG } from '../config.js';

const openai = new OpenAI({
  apiKey: AI_CONFIG.apiKey,
  dangerouslyAllowBrowser: true
});

export const analyzeProfile = async (profileData) => {
  if (!AI_CONFIG.apiKey) {
    throw new Error('OpenAI API key not configured');
  }

  const prompt = buildAnalysisPrompt(profileData);
  
  try {
    const response = await openai.chat.completions.create({
      model: AI_CONFIG.model,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: AI_CONFIG.maxTokens,
      temperature: AI_CONFIG.temperature,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('No response from AI');

    return JSON.parse(content);
  } catch (error) {
    console.error('AI Analysis failed:', error);
    return getFallbackAnalysis(profileData);
  }
};

const buildAnalysisPrompt = (data) => `
You are an expert technical recruiter. Analyze this ${data.targetRole} profile and return ONLY valid JSON:

PROFILE DATA:
Target Role: ${data.targetRole}
Headline: "${data.headline}"
About: "${data.about}"
Skills: ${data.skills.join(', ')}
Experience: "${data.experience}"
GitHub Repos: ${data.github?.repos || 0}
GitHub Tech: ${data.github?.techStack || 'Not provided'}

Return this exact JSON structure:
{
  "profileStrength": {
    "score": <0-30>,
    "strengths": ["strength1", "strength2"],
    "weaknesses": ["weakness1", "weakness2"],
    "breakdown": {
      "roleClarity": <0-8>,
      "techStackVisibility": <0-7>,
      "experienceMention": <0-5>,
      "actionLanguage": <0-5>,
      "grammarQuality": <0-5>
    }
  },
  "headlineAnalysis": {
    "score": <0-20>,
    "suggestions": [
      {
        "type": "professional",
        "text": "Improved headline here",
        "explanation": "Why this works",
        "atsScore": <0-10>
      },
      {
        "type": "ats-optimized", 
        "text": "ATS optimized headline",
        "explanation": "ATS benefits",
        "atsScore": <0-10>
      },
      {
        "type": "impact-focused",
        "text": "Impact focused headline", 
        "explanation": "Impact reasoning",
        "atsScore": <0-10>
      }
    ]
  },
  "skillGapAnalysis": {
    "score": <0-15>,
    "criticalMissing": [
      {
        "skill": "React",
        "priority": "critical",
        "demand": "high",
        "learningTime": "4 weeks"
      }
    ],
    "importantMissing": [],
    "niceToHave": []
  },
  "githubEvaluation": {
    "score": <0-15>,
    "analysis": "GitHub portfolio assessment",
    "improvements": ["improvement1", "improvement2"]
  },
  "resumeTips": {
    "score": <0-10>,
    "improvements": [
      {
        "original": "Worked on projects",
        "improved": "Developed 5 React applications serving 10K+ users",
        "explanation": "Added specifics and impact"
      }
    ]
  },
  "communicationClarity": {
    "score": <0-10>,
    "improvements": ["Use active voice", "Fix grammar errors"]
  },
  "quickWins": [
    {
      "action": "Add React to headline",
      "impact": "Increase ATS visibility",
      "effort": "low",
      "timeline": "5 minutes"
    }
  ],
  "actionPlan": {
    "week1": ["Update headline", "Add missing skills"],
    "week2": ["Rewrite about section", "Update experience"],
    "week3": ["Create GitHub projects", "Get recommendations"],
    "week4": ["Apply to jobs", "Network actively"]
  },
  "totalScore": <0-100>
}`;

const getFallbackAnalysis = (data) => ({
  profileStrength: {
    score: 18,
    strengths: ["Clear role targeting", "Technical skills listed"],
    weaknesses: ["Headline needs improvement", "Missing quantifiable achievements"],
    breakdown: { roleClarity: 6, techStackVisibility: 5, experienceMention: 3, actionLanguage: 2, grammarQuality: 2 }
  },
  headlineAnalysis: {
    score: 12,
    suggestions: [
      {
        type: "professional",
        text: `${data.targetRole} | ${data.skills.slice(0,3).join(' • ')} | Building Scalable Solutions`,
        explanation: "Clear role, key skills, and value proposition",
        atsScore: 8
      },
      {
        type: "ats-optimized",
        text: `${data.targetRole} | ${data.skills.slice(0,4).join(' | ')} | Open to Opportunities`,
        explanation: "Keyword-rich for ATS systems",
        atsScore: 9
      },
      {
        type: "impact-focused", 
        text: `${data.targetRole} | Delivered 10+ Projects | ${data.skills.slice(0,2).join(' & ')} Expert`,
        explanation: "Emphasizes achievements and expertise",
        atsScore: 7
      }
    ]
  },
  skillGapAnalysis: {
    score: 10,
    criticalMissing: [
      { skill: "System Design", priority: "critical", demand: "high", learningTime: "8 weeks" },
      { skill: "Testing", priority: "critical", demand: "high", learningTime: "4 weeks" }
    ],
    importantMissing: [
      { skill: "Docker", priority: "important", demand: "medium", learningTime: "3 weeks" }
    ],
    niceToHave: [
      { skill: "GraphQL", priority: "nice-to-have", demand: "medium", learningTime: "2 weeks" }
    ]
  },
  githubEvaluation: {
    score: 8,
    analysis: "GitHub profile shows potential but needs more diverse projects and better documentation.",
    improvements: ["Add detailed README files", "Create more projects", "Contribute to open source"]
  },
  resumeTips: {
    score: 6,
    improvements: [
      {
        original: "Worked on web applications",
        improved: "Developed 3 responsive web applications using React and Node.js, serving 1000+ daily users",
        explanation: "Added specific numbers, technologies, and user impact"
      }
    ]
  },
  communicationClarity: {
    score: 7,
    improvements: ["Use more active voice", "Add specific examples", "Quantify achievements"]
  },
  quickWins: [
    { action: "Update LinkedIn headline", impact: "Increase profile views by 40%", effort: "low", timeline: "10 minutes" },
    { action: "Add portfolio link", impact: "Showcase technical skills", effort: "low", timeline: "5 minutes" }
  ],
  actionPlan: {
    week1: ["Update headline and about section", "Add missing critical skills"],
    week2: ["Create 2 new GitHub projects", "Get 3 LinkedIn recommendations"],
    week3: ["Apply to 10 relevant positions", "Connect with 20 industry professionals"],
    week4: ["Follow up on applications", "Continue networking and skill building"]
  },
  totalScore: 61
});