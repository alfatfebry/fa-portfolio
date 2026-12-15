import Image from 'next/image';
import StageParallax from '@/components/motion/StageParallax';
import landTop from '@/assets/images/land/land-top.png';
import landDown from '@/assets/images/land/land-down.png';
import scrubTop from '@/assets/images/scrub/scrub-top.png';
import scrubDown from '@/assets/images/scrub/scrub-down.png';
import small01 from '@/assets/images/scrub/small-scrub-01.png';
import small02 from '@/assets/images/scrub/small-scrub-02.png';
import small03 from '@/assets/images/scrub/small-scrub-03.png';
import small04 from '@/assets/images/scrub/small-scrub-04.png';
import small05 from '@/assets/images/scrub/small-scrub-05.png';
import small06 from '@/assets/images/scrub/small-scrub-06.png';
import small07 from '@/assets/images/scrub/small-scrub-07.png';
import Sway from './Sway';

interface LayerItem {
  // ← baru
  id: string;
  src: typeof scrubTop;
  bottom: string;
  width: string;
  left?: string;
  right?: string;
}

interface Layer {
  // ← baru
  id: string;
  src: typeof landTop;
  bottom: string;
  y: [number, number];
  items: LayerItem[];
}

const layers: Layer[] = [
  // ← ditambah tipe
  {
    id: 'top',
    src: landTop,
    bottom: '8%',
    y: [0, 30],
    items: [
      {
        id: 'scrub-down',
        src: scrubDown,
        left: '0',
        bottom: '48%',
        width: '18%',
      },
    ],
  },
  {
    id: 'down',
    src: landDown,
    bottom: '-20%',
    y: [0, 70],
    items: [
      {
        id: 'scrub-top',
        src: scrubTop,
        right: '0',
        bottom: '115%',
        width: '18%',
      },
      { id: 'small-01', src: small01, left: '-1%', bottom: '56%', width: '3%' },
      { id: 'small-02', src: small02, left: '10%', bottom: '74%', width: '3%' },
      { id: 'small-03', src: small03, left: '15%', bottom: '52%', width: '3%' },
      { id: 'small-04', src: small04, left: '57%', bottom: '51%', width: '3%' },
      { id: 'small-05', src: small05, left: '70%', bottom: '73%', width: '3%' },
      { id: 'small-06', src: small06, left: '72%', bottom: '45%', width: '3%' },
      { id: 'small-07', src: small07, left: '85%', bottom: '47%', width: '3%' },
    ],
  },
];

export default function Landscape() {
  return (
    <div aria-hidden='true' className='pointer-events-none absolute inset-0'>
      {layers.map((layer) => (
        <div
          key={layer.id}
          className='absolute left-1/2 w-[max(100%,1280px)] -translate-x-1/2'
          style={{ bottom: layer.bottom }}
        >
          <StageParallax y={layer.y} className='relative'>
            <Image
              src={layer.src}
              alt=''
              sizes='(min-width: 1280px) 100vw, 1280px'
              className='h-auto w-full'
            />

            {layer.items.map((item, index) => (
              <div
                key={item.id}
                className='absolute'
                style={{
                  left: item.left,
                  right: item.right,
                  bottom: item.bottom,
                  width: item.width,
                }}
              >
                <Sway duration={4 + (index % 3)} delay={index * 0.5}>
                  <Image
                    src={item.src}
                    alt=''
                    sizes='20vw'
                    className='h-auto w-full'
                  />
                </Sway>
              </div>
            ))}
          </StageParallax>
        </div>
      ))}
    </div>
  );
}
