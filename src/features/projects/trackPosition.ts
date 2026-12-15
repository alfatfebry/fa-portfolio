export const STEP = 80;
const HOLD_START = 0.3;
const HOLD_END = 0.8;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function trackPosition(progress: number, total: number){
  const local = clamp(progress) * (total - 1);
  const index = Math.floor(local);
  if(index >= total - 1) return total -1;

  const fraction = local - index;
  const t = clamp((fraction - HOLD_START) / (HOLD_END - HOLD_START));
  const eased = t * t * (3 -2 * t);
  return index + eased;
}