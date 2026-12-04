export default function HeroMarquee() {
  return (
    <div className='absolute bottom-0 max-w-full overflow-hidden whitespace-nowrap'>
      <div className='leading-none marquee-track relative max-w-full flex gap-3 bottom font-rubik text- md:text-[10rem] font-normal opacity-5'>
        <span>front end devoper - ui/ux - wordPress </span>
        <span>- front end devoper - ui/ux - wordPress</span>
      </div>
    </div>
  );
}
