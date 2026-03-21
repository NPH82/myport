export interface Repo {
  name: string;
  description: string;
  url: string;
  tags: string[];
}

export const repos: Repo[] = [
  {
    name: 'OutcastRanking',
    description:
      'AI-driven Fantasy Football analytics and ranking application for league management and player evaluation.',
    url: 'https://github.com/NPH82/OutcastRanking',
    tags: ['JavaScript', 'AI/ML', 'Fantasy Football'],
  },
  {
    name: 'Terrapin',
    description:
      'Geolocation application for environmental conservation — monitoring terrapin nesting habits on Cape Cod.',
    url: 'https://github.com/NPH82/Terrapin',
    tags: ['JavaScript', 'Geolocation', 'Conservation'],
  },
];
