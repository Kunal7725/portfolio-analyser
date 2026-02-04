import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft, Save, Trash2 } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { useLocalStorage, useAutoSave } from '../../hooks/useLocalStorage';
import { JOB_ROLES, FORM_CONFIG, STORAGE_KEYS } from '../../config';

const InputForm = ({ onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useLocalStorage(STORAGE_KEYS.draft, {
    targetRole: '',
    headline: '',
    about: '',
    skills: [],
    experience: '',
    github: { repos: '', techStack: '', projects: '' },
    resume: ''
  });
  const [errors, setErrors] = useState({});

  useAutoSave(STORAGE_KEYS.draft, formData);

  const steps = [
    { title: 'Target Role', component: RoleStep },
    { title: 'LinkedIn Headline', component: HeadlineStep },
    { title: 'About Section', component: AboutStep },
    { title: 'Skills', component: SkillsStep },
    { title: 'Experience', component: ExperienceStep },
    { title: 'GitHub (Optional)', component: GitHubStep },
    { title: 'Resume (Optional)', component: ResumeStep }
  ];

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validateStep = (stepIndex) => {
    const newErrors = {};
    
    switch (stepIndex) {
      case 0:
        if (!formData.targetRole) newErrors.targetRole = 'Please select a target role';
        break;
      case 1:
        if (!formData.headline) newErrors.headline = 'Headline is required';
        else if (formData.headline.length < 10) newErrors.headline = 'Headline too short (min 10 characters)';
        else if (formData.headline.length > 220) newErrors.headline = 'Headline too long (max 220 characters)';
        break;
      case 2:
        if (!formData.about) newErrors.about = 'About section is required';
        else if (formData.about.length < 50) newErrors.about = 'About section too short (min 50 characters)';
        break;
      case 3:
        if (formData.skills.length < 5) newErrors.skills = 'Please add at least 5 skills';
        break;
      case 4:
        if (!formData.experience) newErrors.experience = 'Experience is required';
        else if (formData.experience.length < 100) newErrors.experience = 'Please provide more details (min 100 characters)';
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    if (validateStep(currentStep)) {
      onSubmit(formData);
    }
  };

  const clearForm = () => {
    if (confirm('Are you sure you want to clear all data?')) {
      setFormData({
        targetRole: '', headline: '', about: '', skills: [], experience: '',
        github: { repos: '', techStack: '', projects: '' }, resume: ''
      });
      setCurrentStep(0);
      localStorage.removeItem(STORAGE_KEYS.draft);
    }
  };

  const StepComponent = steps[currentStep].component;
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="max-w-4xl mx-auto py-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-bold text-gray-900">Profile Analysis Form</h2>
          <span className="text-sm text-gray-500">Step {currentStep + 1} of {steps.length}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-gradient-primary h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Step Indicators */}
      <div className="flex justify-between mb-8 overflow-x-auto">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center min-w-0 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              index <= currentStep ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {index + 1}
            </div>
            <span className="text-xs text-gray-600 mt-1 text-center">{step.title}</span>
          </div>
        ))}
      </div>

      {/* Form Step */}
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <Card>
          <StepComponent
            data={formData}
            updateData={updateFormData}
            errors={errors}
          />
        </Card>
      </motion.div>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-8">
        <div className="flex space-x-3">
          <Button variant="ghost" onClick={clearForm} leftIcon={<Trash2 className="w-4 h-4" />}>
            Clear All
          </Button>
          <Button variant="ghost" leftIcon={<Save className="w-4 h-4" />}>
            Auto-saved
          </Button>
        </div>

        <div className="flex space-x-3">
          {currentStep > 0 && (
            <Button variant="secondary" onClick={prevStep} leftIcon={<ChevronLeft className="w-4 h-4" />}>
              Previous
            </Button>
          )}
          
          {currentStep < steps.length - 1 ? (
            <Button onClick={nextStep} rightIcon={<ChevronRight className="w-4 h-4" />}>
              Next Step
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
              Analyze Profile
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

// Step Components
const RoleStep = ({ data, updateData, errors }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4">What's your target job role?</h3>
    <p className="text-gray-600 mb-6">This helps us provide personalized analysis and recommendations.</p>
    
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {JOB_ROLES.map(role => (
        <button
          key={role}
          onClick={() => updateData('targetRole', role)}
          className={`p-4 text-left border rounded-lg transition-all ${
            data.targetRole === role
              ? 'border-primary-500 bg-primary-50 text-primary-700'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          {role}
        </button>
      ))}
    </div>
    {errors.targetRole && <p className="text-red-500 text-sm mt-2">{errors.targetRole}</p>}
  </div>
);

const HeadlineStep = ({ data, updateData, errors }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4">Your LinkedIn Headline</h3>
    <p className="text-gray-600 mb-6">Copy and paste your current LinkedIn headline.</p>
    
    <textarea
      value={data.headline}
      onChange={(e) => updateData('headline', e.target.value)}
      placeholder="e.g., Frontend Developer | React, JavaScript, TypeScript | Building User-Centric Applications"
      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
      rows={3}
      maxLength={FORM_CONFIG.characterLimits.headline}
    />
    
    <div className="flex justify-between items-center mt-2">
      <span className={`text-sm ${data.headline.length > 200 ? 'text-red-500' : 'text-gray-500'}`}>
        {data.headline.length}/{FORM_CONFIG.characterLimits.headline} characters
      </span>
    </div>
    {errors.headline && <p className="text-red-500 text-sm mt-2">{errors.headline}</p>}
  </div>
);

const AboutStep = ({ data, updateData, errors }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4">About Section</h3>
    <p className="text-gray-600 mb-6">Copy your LinkedIn "About" section here.</p>
    
    <textarea
      value={data.about}
      onChange={(e) => updateData('about', e.target.value)}
      placeholder="Passionate developer with 3+ years of experience building scalable web applications..."
      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
      rows={8}
      maxLength={FORM_CONFIG.characterLimits.about}
    />
    
    <div className="flex justify-between items-center mt-2">
      <span className={`text-sm ${data.about.length > 2500 ? 'text-red-500' : 'text-gray-500'}`}>
        {data.about.length}/{FORM_CONFIG.characterLimits.about} characters
      </span>
    </div>
    {errors.about && <p className="text-red-500 text-sm mt-2">{errors.about}</p>}
  </div>
);

const SkillsStep = ({ data, updateData, errors }) => {
  const [skillInput, setSkillInput] = useState('');
  
  const addSkill = () => {
    if (skillInput.trim() && !data.skills.includes(skillInput.trim())) {
      updateData('skills', [...data.skills, skillInput.trim()]);
      setSkillInput('');
    }
  };
  
  const removeSkill = (skillToRemove) => {
    updateData('skills', data.skills.filter(skill => skill !== skillToRemove));
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Your Skills</h3>
      <p className="text-gray-600 mb-6">Add your technical and soft skills (minimum 5 required).</p>
      
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addSkill()}
          placeholder="e.g., React, JavaScript, Problem Solving"
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
        <Button onClick={addSkill}>Add</Button>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {data.skills.map((skill, index) => (
          <span
            key={index}
            className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
          >
            {skill}
            <button
              onClick={() => removeSkill(skill)}
              className="ml-2 text-primary-600 hover:text-primary-800"
            >
              ×
            </button>
          </span>
        ))}
      </div>
      
      <p className="text-sm text-gray-500">Skills added: {data.skills.length}</p>
      {errors.skills && <p className="text-red-500 text-sm mt-2">{errors.skills}</p>}
    </div>
  );
};

const ExperienceStep = ({ data, updateData, errors }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4">Experience & Projects</h3>
    <p className="text-gray-600 mb-6">Describe your work experience, projects, or achievements.</p>
    
    <textarea
      value={data.experience}
      onChange={(e) => updateData('experience', e.target.value)}
      placeholder="• Built responsive web applications using React and Node.js&#10;• Led a team of 3 developers on e-commerce platform&#10;• Improved application performance by 40%"
      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
      rows={8}
    />
    
    <p className="text-sm text-gray-500 mt-2">{data.experience.length} characters</p>
    {errors.experience && <p className="text-red-500 text-sm mt-2">{errors.experience}</p>}
  </div>
);

const GitHubStep = ({ data, updateData }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4">GitHub Information (Optional)</h3>
    <p className="text-gray-600 mb-6">Help us evaluate your coding portfolio.</p>
    
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Number of public repositories</label>
        <input
          type="number"
          value={data.github.repos}
          onChange={(e) => updateData('github', { ...data.github, repos: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          placeholder="e.g., 15"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Primary tech stack</label>
        <input
          type="text"
          value={data.github.techStack}
          onChange={(e) => updateData('github', { ...data.github, techStack: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          placeholder="e.g., React, Node.js, Python, MongoDB"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Brief project descriptions</label>
        <textarea
          value={data.github.projects}
          onChange={(e) => updateData('github', { ...data.github, projects: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          rows={4}
          placeholder="Describe your key projects and their impact..."
        />
      </div>
    </div>
  </div>
);

const ResumeStep = ({ data, updateData }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4">Resume Text (Optional)</h3>
    <p className="text-gray-600 mb-6">Paste key bullet points from your resume for improvement suggestions.</p>
    
    <textarea
      value={data.resume}
      onChange={(e) => updateData('resume', e.target.value)}
      placeholder="• Developed web applications&#10;• Worked with team members&#10;• Responsible for bug fixes"
      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
      rows={8}
    />
    
    <p className="text-sm text-gray-500 mt-2">{data.resume.length} characters</p>
  </div>
);

export default InputForm;