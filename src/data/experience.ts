export interface Experience {
  id: number;
  role: string;
  company?: string;
  companyNote?: string;
  period: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Program Scrum Master',
    company: 'Dell Technologies',
    period: 'Jan 2024 – Present',
    highlights: [
      'Lead 8 Scrum Masters and 50+developers across enterprise program teams',
      'Achieving 99%+ automation coverage through strategic quality initiatives',
      'Scrum@Scale implementation; PowerProtect Data Manager Release Lead for Data Manager Appliance',
      'Drive Jira automation & hygiene standards; implemented data-driven KPIs for delivery risk identification',
    ],
  },
  {
    id: 2,
    role: 'Business Continuity Scrum Master',
    company: 'Dell Technologies',
    period: 'Sep 2022 – May 2024',
    highlights: [
      'Ensured cross-functional collaboration and enterprise business continuity',
      'Overlapped with Program Scrum Master role for final 5 months',
      'Drove virtual collaboration and Agile transformation across organizational boundaries',
    ],
  },
  {
    id: 3,
    role: 'GDP Career Pillar Lead',
    company: 'Dell Technologies',
    companyNote: 'Volunteer',
    period: '~3 years',
    highlights: [
      'Conducted one-on-one conversations with Senior Vice Presidents on career growth strategies',
      'Led professional development meetings for recent graduates focused on networking and advancement',
      'Facilitated sessions on upward mobility pathways within the organization',
    ],
  },
  {
    id: 4,
    role: 'Freelance Web Developer',
    period: '2017 – Present',
    highlights: [
      'Led 3-person development team for environmental conservation client monitoring terrapin nesting on Cape Cod',
      'Leveraged AI models to develop end-to-end applications for Fantasy Football analytics and management',
    ],
  },
  {
    id: 5,
    role: 'Union Carpenter / Carpenter Steward',
    period: 'Jul 2005 – Feb 2020',
    highlights: [
      'Led teams in fast-paced, production-driven environments completing projects on time and on budget',
      'Served as liaison between retail management/owners and union employees',
      'Applied problem-solving and critical thinking to resolve time-sensitive issues',
    ],
  },
];
