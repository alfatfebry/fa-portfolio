export interface Stat{
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export const aboutIntro = 'Hello! I am Febry, a front-end engineer who loves building interactive and accessible web experiences.';

export const stats: Stat[] = [
  { id: 'projects', value: 10, suffix: '+', label: 'Projects built' },
  { id: 'tech', value: 150, suffix: '+', label: 'Technologies used' },
  { id: 'years', value: 12, suffix: '', label: 'Years learning' },
];

