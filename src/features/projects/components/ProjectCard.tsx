import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
}

export default function ProjectCard({
  project,
  index,
  total,
}: ProjectCardProps) {
  return (
    <article className='flex h-full flex-col rounded-2xl border border-white/5 bg-white/8 p-4 '>
      <p className='text-sm text-white/60'>
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </p>
      <div className='mt-3 min-h-0 flex-1 rounded-xl bg-white/10' />
      <h3 className='mt-4 text-2xl font-semibold md:text-3xl'>
        {project.title}
      </h3>
      <p className='mt-1 text-white/70'>{project.category}</p>
    </article>
  );
}
