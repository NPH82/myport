export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Agile & Scrum',
    skills: [
      'Scrum',
      'Scrum@Scale',
      'Scaled Agile Frameworks',
      'Continuous Improvement',
      'Agile Coaching & Mentoring',
    ],
  },
  {
    category: 'Tools & Platforms',
    skills: [
      'Jira Administration & Automation',
      'Jenkins',
      'Ansible',
      'Git',
      'Ollama',
      'Cursor',
      'MS Co-pilot',
      'GitHub Co-pilot',
      'Windsurf',
    ],
  },
  {
    category: 'Development',
    skills: [
      'HTML5',
      'CSS',
      'JavaScript',
      'React',
      'Vue.js',
      'Node.js',
      'Express',
      'MongoDB',
      'SQL',
      'jQuery',
      'Bootstrap',
      'Java',
      'Spec Driven Development',
    ],
  },
  {
    category: 'Key Competencies',
    skills: [
      'Engineering Quality Improvement',
      'Metrics & KPI Tracking',
      'Defect Management',
      'Data-Driven Decision Making',
      'Stakeholder Management',
    ],
  },
];
