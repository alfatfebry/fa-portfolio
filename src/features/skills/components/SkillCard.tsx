import Image from 'next/image';
import type { Skill } from '../types';

export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <li className='group flex flex-col items-center gap-3'>
      <div className='flex h-24 w-24 items-center justify-center rounded-3xl border border-white/15 bg-white/10 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-accent md:h-28 md:w-28'>
        {skill.icon ? (
          <Image
            src={skill.icon}
            alt=''
            width={48}
            height={48}
            className='object-contain h-12 w-12'
          />
        ) : (
          <span
            className='text-3xl font-semibold text-white/70'
            aria-hidden='true'
          >
            {skill.name.charAt(0)}
          </span>
        )}
      </div>
      <span className='text-center text-sm text-white/80'>{skill.name}</span>
    </li>
  );
}
