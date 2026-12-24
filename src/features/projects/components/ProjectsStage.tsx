'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useStageProgress } from '@/components/motion/ScrollStage';
import { projects } from '../data';
import ProjectCard from './ProjectCard';
import ProjectBullets from './ProjectBullets';
import type { Project } from '../types';
import { trackPosition, STEP } from '../trackPosition';

// const STEP = 70;
// const HOLD_START = 0.3;
// const HOLD_END = 0.8;

// const clamp = (value: number) => Math.min(1, Math.max(0, value));

// function trackPosition(progress: number, total: number) {
//   const local = clamp(progress) * (total - 1);
//   const index = Math.floor(local);
//   if (index >= total - 1) return total - 1;

//   const fraction = local - index;
//   const t = clamp((fraction - HOLD_START) / (HOLD_END - HOLD_START));
//   const eased = t * t * (3 - 2 * t);

//   return index + eased;
// }

// function Track({ progress, projects }: { progress: MotionValue<number> }) {
//   const y = useTransform(
//     progress,
//     (p) => `${-trackPosition(p, projects.length) * STEP}%`
//   );

//   return (
//     <motion.div style={{ y }} className='absolute inset-0'>
//       {projects.map((project, index) => (
//         <div key={project.id} className='h-[70%]'>
//           <div className='h-[95%]'>
//             <ProjectCard
//               project={project}
//               index={index}
//               total={projects.length}
//             />
//           </div>
//         </div>
//       ))}
//     </motion.div>
//   );
// }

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
