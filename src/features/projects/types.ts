export interface Project {
  id: number;
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string | null;
  stack: string[];
}