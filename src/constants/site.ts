export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export const website = {
  name: 'Kensa',
  nativeName: '検査',
  tagline: 'A local review desk for GitLab, GitHub and Azure DevOps.',
  description:
    'Kensa is a desktop app for code review. Files that need a human go to the top, noise folds away, and your code goes nowhere but your own hosts.',
  url: APP_URL,
  accentColor: '#FF5E69',
  repo: 'Kars1996/kensa',
  repoUrl: 'https://github.com/Kars1996/kensa'
} as const;
