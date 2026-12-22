import Image from 'next/image';
import wave from '@/assets/images/underwater/wave.svg';
import plantBack from '@/assets/images/underwater/plant-back.svg';
import plantFront from '@/assets/images/underwater/plant-front.svg';
import Bubbles from './Bubbles';
import Fishes from './Fishes';

export default function UnderwaterBackground() {
  return (
    <div
      className='pointer-events-none absolute inset-0 overflow-hidden'
      aria-hidden='true'
    >
      <div
        className='absolute inset-0 opacity-6'
        style={{
          backgroundImage: `url(${wave.src})`,
          backgroundRepeat: 'repeat-y',
          backgroundSize: '100% auto',
        }}
      />

      <Bubbles />
      <Fishes />

      <Image
        src={plantBack}
        alt=''
        className='absolute bottom-0 left-0 h-auto w-full opacity-50'
      />

      <Image
        src={plantFront}
        alt=''
        className='absolute bottom-0 left-0 h-auto w-full opacity-60'
      />
    </div>
  );
}
