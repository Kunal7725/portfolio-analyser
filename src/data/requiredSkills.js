export const skillsByRole = {
  'Frontend Developer': {
    technical: {
      critical: ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Responsive Design', 'REST APIs'],
      important: ['TypeScript', 'Redux', 'Webpack', 'Testing (Jest)', 'CSS Frameworks', 'Performance Optimization'],
      niceToHave: ['Next.js', 'GraphQL', 'Web Accessibility', 'PWA', 'Web Animations', 'CI/CD']
    },
    soft: ['Problem Solving', 'Communication', 'Teamwork', 'Attention to Detail', 'Time Management']
  },
  'Backend Developer': {
    technical: {
      critical: ['Node.js', 'Express', 'SQL', 'REST APIs', 'Git', 'Authentication', 'Database Design'],
      important: ['MongoDB', 'Redis', 'Docker', 'Testing', 'Microservices', 'API Security'],
      niceToHave: ['GraphQL', 'AWS/Azure', 'Kubernetes', 'Message Queues', 'Caching', 'Load Balancing']
    },
    soft: ['Problem Solving', 'Analytical Thinking', 'Communication', 'Documentation', 'Debugging']
  },
  'Full Stack Developer': {
    technical: {
      critical: ['JavaScript', 'React', 'Node.js', 'SQL', 'REST APIs', 'Git', 'HTML/CSS', 'Database'],
      important: ['TypeScript', 'Express', 'Redux', 'Docker', 'Authentication', 'Testing', 'Deployment'],
      niceToHave: ['Next.js', 'GraphQL', 'AWS', 'Redis', 'CI/CD', 'Microservices', 'WebSockets']
    },
    soft: ['Problem Solving', 'Communication', 'Adaptability', 'Project Management', 'Collaboration']
  },
  'MERN Stack Developer': {
    technical: {
      critical: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript', 'REST APIs', 'Git', 'Authentication'],
      important: ['Redux', 'Mongoose', 'JWT', 'Testing', 'Deployment', 'Responsive Design'],
      niceToHave: ['TypeScript', 'GraphQL', 'Next.js', 'Docker', 'AWS', 'CI/CD', 'WebSockets']
    },
    soft: ['Full-stack Thinking', 'Problem Solving', 'Communication', 'Time Management']
  },
  'Java Developer': {
    technical: {
      critical: ['Java', 'Spring Boot', 'SQL', 'REST APIs', 'Git', 'Maven/Gradle', 'OOP Principles'],
      important: ['Hibernate', 'JUnit', 'Microservices', 'Docker', 'MySQL/PostgreSQL', 'Design Patterns'],
      niceToHave: ['Spring Cloud', 'Kubernetes', 'Kafka', 'Redis', 'AWS', 'CI/CD']
    },
    soft: ['Problem Solving', 'Analytical Thinking', 'Code Review', 'Documentation']
  },
  'Data Analyst': {
    technical: {
      critical: ['SQL', 'Excel', 'Python', 'Data Visualization', 'Statistics', 'Tableau/Power BI'],
      important: ['Pandas', 'NumPy', 'R', 'Data Cleaning', 'A/B Testing', 'ETL Processes'],
      niceToHave: ['Machine Learning', 'Big Data Tools', 'Cloud Platforms', 'Dashboard Design']
    },
    soft: ['Analytical Thinking', 'Communication', 'Business Acumen', 'Attention to Detail']
  },
  'DevOps Engineer': {
    technical: {
      critical: ['Docker', 'Kubernetes', 'CI/CD', 'AWS/Azure', 'Linux', 'Git', 'Monitoring'],
      important: ['Terraform', 'Jenkins', 'Ansible', 'Prometheus', 'Grafana', 'Shell Scripting'],
      niceToHave: ['Service Mesh', 'GitOps', 'Security', 'Performance Tuning']
    },
    soft: ['Problem Solving', 'Automation Mindset', 'Communication', 'Collaboration']
  }
};