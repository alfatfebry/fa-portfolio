'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useStageProgress } from '@/components/motion/ScrollStage';
import ProjectCard from './ProjectCard';
import ProjectBullets from './ProjectBullets';
import type { Project } from '../types';
import { trackPosition, STEP } from '../trackPosition';

function Track({
  progress,
  projects,
}: {
  progress: MotionValue<number>;
  projects: Project[];
}) {
  const y = useTransform(
    progress,
    (p) => `${-trackPosition(p, projects.length) * STEP}%`
  );

  return (
    <motion.div style={{ y }} className='absolute inset-0'>
      {projects.map((project, index) => (
        <div key={project.id} style={{ height: `${STEP}%` }}>
          <div className='h-[95%]'>
            <ProjectCard
              project={project}
              index={index}
              total={projects.length}
            />
          </div>
        </div>
      ))}
    </motion.div>
  );
}

export default function ProjectsStage({ projects }: { projects: Project[] }) {
  const progress = useStageProgress();
  if (!progress || projects.length === 0) return null;

  return (
    <div className='max-w-6xl mx-auto relative flex h-full flex-col px-6 pt-14 pb-6 md:pt-36'>
      {/* <h2 className='text-3xl font-semibold md:text-5xl'>Latest projects</h2> */}

      <div className='mx-auto mb-6 flex w-full max-w-3xl flex-1 gap-4 md:gap-6'>
        <div className='relative min-h-0 flex-1 overflow-hidden'>
          <Track progress={progress} projects={projects} />
        </div>
        <ProjectBullets total={projects.length} progress={progress} />
      </div>
    </div>
  );
}
