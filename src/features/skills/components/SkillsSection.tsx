import { skills } from '../data';
import SkillCard from './SkillCard';
import UnderwaterBackground from './UnderwaterBackground';

export default function SkillsSection() {
  return (
    <section className='relative overflow-hidden bg-linear-to-b from-[#4B7873] to-[#585E5E] text-white'>
      <UnderwaterBackground />
      <div className='max-w-6xl mx-auto'>
        <h2 className='px-6 py-20 md:py-28'>Skill and Tools</h2>
        <p className='mt-3 text-center text-white/70'>
          For those who know what they&apos;re looking for..
        </p>

        <ul className='mt-12 grid grid-cols-3 justify-items-center gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-3'>
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </ul>
      </div>
    </section>
  );
}
