'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import { trackPosition } from '../trackPosition';

interface BulletProps {
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function Bullet({ index, total, progress }: BulletProps) {
  // 0 = bullet ini sedang aktif, 1 = jauh dari aktif
  const distance = useTransform(progress, (p) =>
    Math.min(1, Math.abs(trackPosition(p, total) - index))
  );

  const scale = useTransform(distance, (d) => 1.2 - d * 0.2);
  const backgroundColor = useTransform(
    distance,
    (d) => `rgba(255, 255, 255, ${1 - d})`
  );
  const color = useTransform(distance, (d) =>
    d < 0.5 ? '#1D1D1B' : '#ffffff'
  );

  return (
    <motion.li
      style={{ scale, backgroundColor, color }}
      className='flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-xs font-semibold md:h-10 md:w-10 md:text-sm'
    >
      {String(index + 1).padStart(2, '0')}
    </motion.li>
  );
}

interface ProjectBulletsProps {
  total: number;
  progress: MotionValue<number>;
}

export default function ProjectBullets({
  total,
  progress,
}: ProjectBulletsProps) {
  return (
    <ol
      aria-hidden='true'
      className='flex flex-col items-center justify-center gap-3'
    >
      {Array.from({ length: total }, (_, i) => (
        <Bullet key={i} index={i} total={total} progress={progress} />
      ))}
    </ol>
  );
}
