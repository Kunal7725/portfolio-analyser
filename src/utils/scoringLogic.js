import { skillsByRole } from '../data/requiredSkills.js';
import { strongActionVerbs, weakVerbs } from '../data/actionVerbs.js';

export const calculateProfileStrength = (profile) => {
  let score = 0;
  const breakdown = {};
  
  // Role Clarity (8 points)
  breakdown.roleClarity = evaluateRoleClarity(profile.headline, profile.about, profile.targetRole);
  
  // Tech Stack Visibility (7 points)  
  breakdown.techStackVisibility = evaluateTechStack(profile.skills, profile.about);
  
  // Experience Mention (5 points)
  breakdown.experienceMention = evaluateExperience(profile.about, profile.experience);
  
  // Action Language (5 points)
  breakdown.actionLanguage = evaluateActionWords(profile.about, profile.experience);
  
  // Grammar Quality (5 points)
  breakdown.grammarQuality = evaluateGrammar(profile.headline, profile.about);
  
  score = Object.values(breakdown).reduce((a, b) => a + b, 0);
  
  return { score, breakdown };
};

export const calculateSkillScore = (userSkills, targetRole) => {
  const requiredSkills = skillsByRole[targetRole];
  if (!requiredSkills) return { score: 0, breakdown: {}, missing: {} };
  
  const userSkillsLower = userSkills.map(s => s.toLowerCase());
  
  // Technical Skills Coverage (8 points)
  const criticalMatch = requiredSkills.technical.critical.filter(skill => 
    userSkillsLower.some(userSkill => userSkill.includes(skill.toLowerCase()))
  );
  const importantMatch = requiredSkills.technical.important.filter(skill =>
    userSkillsLower.some(userSkill => userSkill.includes(skill.toLowerCase()))
  );
  
  const criticalScore = Math.min(8, (criticalMatch.length / requiredSkills.technical.critical.length) * 8);
  
  // Soft Skills (4 points)
  const softMatch = requiredSkills.soft.filter(skill =>
    userSkillsLower.some(userSkill => userSkill.includes(skill.toLowerCase()))
  );
  const softScore = Math.min(4, (softMatch.length / requiredSkills.soft.length) * 4);
  
  // Trending Tech (3 points)
  const trendingTech = ['AI', 'Machine Learning', 'Cloud', 'Microservices', 'DevOps'];
  const trendingMatch = trendingTech.filter(tech =>
    userSkillsLower.some(skill => skill.includes(tech.toLowerCase()))
  );
  const trendingScore = Math.min(3, trendingMatch.length);
  
  return {
    score: criticalScore + softScore + trendingScore,
    breakdown: {
      technicalCoverage: criticalScore,
      softSkillsPresence: softScore,
      trendingTech: trendingScore
    },
    missing: {
      critical: requiredSkills.technical.critical.filter(skill => 
        !userSkillsLower.some(userSkill => userSkill.includes(skill.toLowerCase()))
      ),
      important: requiredSkills.technical.important.filter(skill =>
        !userSkillsLower.some(userSkill => userSkill.includes(skill.toLowerCase()))
      ),
      niceToHave: requiredSkills.technical.niceToHave.filter(skill =>
        !userSkillsLower.some(userSkill => userSkill.includes(skill.toLowerCase()))
      )
    }
  };
};

const evaluateRoleClarity = (headline, about, targetRole) => {
  let score = 0;
  const text = (headline + ' ' + about).toLowerCase();
  
  if (text.includes(targetRole.toLowerCase())) score += 3;
  if (text.includes('developer') || text.includes('engineer') || text.includes('analyst')) score += 2;
  if (text.includes('experience') || text.includes('years')) score += 2;
  if (text.includes('senior') || text.includes('junior') || text.includes('lead')) score += 1;
  
  return Math.min(8, score);
};

const evaluateTechStack = (skills, about) => {
  let score = 0;
  
  if (skills.length >= 5) score += 3;
  if (skills.length >= 10) score += 2;
  if (about.toLowerCase().includes('javascript') || about.toLowerCase().includes('python')) score += 2;
  
  return Math.min(7, score);
};

const evaluateExperience = (about, experience) => {
  let score = 0;
  const text = (about + ' ' + experience).toLowerCase();
  
  if (text.includes('project') || text.includes('application')) score += 2;
  if (text.includes('team') || text.includes('collaborate')) score += 1;
  if (text.includes('built') || text.includes('developed') || text.includes('created')) score += 2;
  
  return Math.min(5, score);
};

const evaluateActionWords = (about, experience) => {
  let score = 0;
  const text = (about + ' ' + experience).toLowerCase();
  
  const strongCount = strongActionVerbs.technical.filter(verb => 
    text.includes(verb.toLowerCase())
  ).length;
  
  const weakCount = weakVerbs.filter(verb => 
    text.includes(verb.toLowerCase())
  ).length;
  
  score = Math.min(5, strongCount - weakCount);
  return Math.max(0, score);
};

const evaluateGrammar = (headline, about) => {
  let score = 5;
  const text = headline + ' ' + about;
  
  // Simple grammar checks
  if (text.includes('..') || text.includes('??')) score -= 1;
  if (text.length > 0 && text[0] !== text[0].toUpperCase()) score -= 1;
  if (text.includes(' i ') || text.includes(' i\'')) score -= 1;
  
  return Math.max(0, score);
};