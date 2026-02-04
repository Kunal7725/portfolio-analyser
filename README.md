# LinkedIn Portfolio Analyzer

> AI-powered career optimization tool to enhance your LinkedIn profile and boost your career prospects.

![LinkedIn Portfolio Analyzer](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-5.0.8-purple.svg)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--3.5--turbo-green.svg)

## 🚀 Features

### Complete Profile Analysis (100 Points)
- **Profile Strength Analysis (30 points)** - Comprehensive evaluation of your LinkedIn profile's effectiveness
- **AI-Powered Headlines (20 points)** - 3 optimized headline variations tailored to your target role
- **Skill Gap Detection (15 points)** - Identify missing technical and soft skills for your career goals
- **GitHub Portfolio Review (15 points)** - Evaluate your coding portfolio and repository quality
- **Resume Enhancement (10 points)** - Transform weak bullet points into powerful STAR method statements
- **Communication Analysis (10 points)** - Assess clarity, tone, and professionalism of your content

### AI-Powered Insights
- ✨ **Smart Suggestions** - Personalized recommendations based on your target role
- 🎯 **ATS Optimization** - Improve visibility to recruiters and hiring managers
- 📊 **Detailed Scoring** - Comprehensive breakdown of your profile's strengths and weaknesses
- 🚀 **Quick Wins** - Priority actions for immediate impact
- 📅 **30-Day Action Plan** - Step-by-step roadmap for profile optimization

### User Experience
- 🎨 **Modern Design** - Beautiful gradient-based UI with smooth animations
- 📱 **Responsive** - Works perfectly on desktop, tablet, and mobile
- ⚡ **Fast** - Optimized performance with lazy loading and code splitting
- 🔒 **Privacy-First** - No signup required, data stays in your browser
- 💾 **Auto-Save** - Never lose your progress with automatic draft saving

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **AI Integration**: OpenAI GPT-3.5-turbo
- **Charts**: Recharts
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Export**: jsPDF + html2canvas

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn
- OpenAI API key

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/linkedin-portfolio-analyzer.git
   cd linkedin-portfolio-analyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```env
   VITE_OPENAI_API_KEY=sk-proj-your-openai-api-key-here
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `VITE_OPENAI_API_KEY` | Your OpenAI API key | - | ✅ |
| `VITE_OPENAI_MODEL` | OpenAI model to use | `gpt-3.5-turbo` | ❌ |
| `VITE_OPENAI_MAX_TOKENS` | Maximum tokens per request | `2000` | ❌ |
| `VITE_OPENAI_TEMPERATURE` | AI creativity level (0-1) | `0.7` | ❌ |
| `VITE_APP_NAME` | Application name | `LinkedIn Portfolio Analyzer` | ❌ |
| `VITE_DEBUG_MODE` | Enable debug logging | `false` | ❌ |

### Getting OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key and add it to your `.env` file

**Note**: Keep your API key secure and never commit it to version control.

## 🏗️ Project Structure

```
linkedin-portfolio-analyzer/
├── public/                     # Static assets
├── src/
│   ├── components/            # React components
│   │   ├── layout/           # Layout components (Header, Footer, Container)
│   │   ├── form/             # Form components (InputForm, StepIndicator)
│   │   ├── analysis/         # Analysis components (Dashboard, ScoreCard)
│   │   ├── suggestions/      # AI suggestion components
│   │   ├── ui/               # Reusable UI components (Button, Card, Badge)
│   │   ├── feedback/         # Feedback components (Loading, Error)
│   │   └── export/           # Export functionality
│   ├── data/                 # Static data (skills, keywords, rubrics)
│   ├── utils/                # Utility functions
│   ├── hooks/                # Custom React hooks
│   ├── contexts/             # React contexts
│   ├── styles/               # CSS and styling
│   └── assets/               # Images and icons
├── .env.example              # Environment variables template
├── package.json              # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── README.md                # This file
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Add environment variables**
   - Go to your Vercel dashboard
   - Navigate to your project settings
   - Add your `VITE_OPENAI_API_KEY` in the Environment Variables section

### Deploy to Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build and deploy**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deploy script to package.json**
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Build and deploy**
   ```bash
   npm run build
   npm run deploy
   ```

## 📖 Usage Guide

### For End Users

1. **Start Analysis**
   - Click "Start Free Analysis" on the homepage
   - No signup or email required

2. **Fill Profile Information**
   - Select your target job role
   - Enter your LinkedIn headline
   - Paste your "About" section
   - List your skills (minimum 5)
   - Describe your experience/projects
   - Add GitHub information (optional)
   - Include resume text (optional)

3. **Get AI Analysis**
   - Wait 30-60 seconds for AI processing
   - View your comprehensive score out of 100
   - Read personalized suggestions and improvements

4. **Take Action**
   - Copy optimized headlines
   - Review skill gap recommendations
   - Follow the 30-day action plan
   - Export results as PDF

### For Developers

#### Adding New Job Roles

Edit `src/data/requiredSkills.js`:

```javascript
export const skillsByRole = {
  'Your New Role': {
    technical: {
      critical: ['skill1', 'skill2'],
      important: ['skill3', 'skill4'],
      niceToHave: ['skill5', 'skill6']
    },
    soft: ['communication', 'teamwork']
  }
};
```

#### Customizing Scoring Logic

Modify `src/utils/scoringLogic.js` to adjust scoring algorithms:

```javascript
export const calculateProfileStrength = (profile) => {
  // Your custom scoring logic
  return { score, breakdown };
};
```

#### Adding New UI Components

Follow the established patterns in `src/components/ui/`:

```javascript
import React from 'react';
import { motion } from 'framer-motion';

const YourComponent = ({ children, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default YourComponent;
```

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

The project includes:
- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting (via ESLint)
- **Error Boundaries** - Graceful error handling
- **TypeScript-ready** - Easy migration path

### Performance Optimizations

- **Code Splitting** - Lazy loading of heavy components
- **Bundle Analysis** - Optimized chunk splitting
- **Image Optimization** - Responsive images with proper formats
- **Caching** - Aggressive caching of static assets

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Add tests** (if applicable)
5. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
6. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style
- Add comments for complex logic
- Update documentation for new features
- Test on multiple devices/browsers
- Ensure accessibility compliance

## 🐛 Troubleshooting

### Common Issues

**1. OpenAI API Errors**
```
Error: Invalid API key
```
- Verify your API key in `.env`
- Check if you have sufficient OpenAI credits
- Ensure the key starts with `sk-`

**2. Build Failures**
```
Error: Cannot resolve module
```
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Check Node.js version (16+ required)

**3. Styling Issues**
```
Tailwind classes not working
```
- Verify `tailwind.config.js` content paths
- Check if PostCSS is configured correctly
- Restart the development server

**4. Performance Issues**
- Enable production build: `npm run build && npm run preview`
- Check browser dev tools for bundle size
- Verify lazy loading is working

### Getting Help

- 📧 **Email**: hello@portfolioanalyzer.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/your-username/linkedin-portfolio-analyzer/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/your-username/linkedin-portfolio-analyzer/discussions)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** - For providing the GPT API that powers our AI analysis
- **Tailwind CSS** - For the amazing utility-first CSS framework
- **Framer Motion** - For smooth and beautiful animations
- **Lucide** - For the comprehensive icon library
- **Vercel** - For seamless deployment and hosting

## 🔮 Roadmap

### Phase 1: Foundation ✅
- [x] Project setup and configuration
- [x] Basic UI components
- [x] Landing page with features
- [x] Error handling and boundaries

### Phase 2: Form Implementation 🚧
- [ ] Multi-step form with validation
- [ ] Character counters and limits
- [ ] Auto-save functionality
- [ ] Progress indicators

### Phase 3: AI Integration 📋
- [ ] OpenAI service implementation
- [ ] Prompt engineering and optimization
- [ ] Response parsing and validation
- [ ] Error handling and retries

### Phase 4: Scoring Engine 📋
- [ ] Profile strength algorithms
- [ ] Skill gap analysis
- [ ] Resume improvement logic
- [ ] Communication assessment

### Phase 5: Results Dashboard 📋
- [ ] Score visualization
- [ ] Detailed breakdowns
- [ ] AI suggestions display
- [ ] Action plan generation

### Phase 6: Advanced Features 📋
- [ ] PDF export functionality
- [ ] Comparison with past analyses
- [ ] Social sharing
- [ ] Analytics and insights

### Future Enhancements 🔮
- [ ] Multiple language support
- [ ] Dark mode theme
- [ ] Mobile app version
- [ ] Integration with LinkedIn API
- [ ] Team/organization features
- [ ] Advanced analytics dashboard

---

**Made with ❤️ and ☕ by developers who care about your career success.**

*Star this repo if it helped you land your dream job! 🌟*