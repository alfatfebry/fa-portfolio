function seededRandom(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const random = seededRandom(7);

const bubbles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: Number((random() * 100).toFixed(2)),
  size: Number((4 + random() * 14).toFixed(2)),
  duration: Number((12 + random() * 14).toFixed(2)),
  delay: Number((-random() * 26).toFixed(2)),
  sway: Number((8 + random() * 16).toFixed(2)),
}));

export default function Bubbles() {
  return (
    <div
      aria-hidden='true'
      className='pointer-events-none absolute inset-0'
      style={{ containerType: 'size' }}
    >
      {bubbles.map((bubble) => (
        <span
          key={bubble.id}
          className='bubble absolute bottom-0'
          style={{
            left: `${bubble.left}%`,
            animationDuration: `${bubble.duration}s`,
            animationDelay: `${bubble.delay}s`,
          }}
        >
          <span
            className='bubble-sway block rounded-full border border-white/50 bg-white/10'
            style={{
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              ['--sway' as string]: `${bubble.sway}px`,
              animationDuration: `${bubble.duration / 3}s`,
            }}
          />
        </span>
      ))}
    </div>
  );
}
