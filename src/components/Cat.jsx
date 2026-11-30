import { useEffect, useState } from 'react';

// Placeholder ascii cat. Blinks now and then; click to pet.
const EYES = { open: 'o.o', blink: '-.-', happy: '^.^' };

const drawCat = (eyes) =>
  String.raw`
  /\_/\
 ( ${eyes} )
  > ^ <
 /     \
|       |  )
 \_|_|_/__/`.slice(1);

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const Cat = ({ hint }) => {
  const [mood, setMood] = useState('open');

  // idle blink every few seconds (unless petted or reduced motion)
  useEffect(() => {
    if (prefersReducedMotion() || mood !== 'open') return;
    const id = setTimeout(() => {
      setMood('blink');
      setTimeout(() => setMood((m) => (m === 'blink' ? 'open' : m)), 160);
    }, 3200 + Math.random() * 2400);
    return () => clearTimeout(id);
  }, [mood]);

  // happy face fades back to normal
  useEffect(() => {
    if (mood !== 'happy') return;
    const id = setTimeout(() => setMood('open'), 1400);
    return () => clearTimeout(id);
  }, [mood]);

  const petted = mood === 'happy';

  return (
    <div className="flex items-center gap-6">
      <button
        type="button"
        onClick={() => setMood('happy')}
        aria-label="pet the cat"
        className="cursor-pointer select-none focus-visible:outline-none"
      >
        <pre className="m-0 font-mono text-art text-fg">{drawCat(EYES[mood])}</pre>
      </button>
      <span className="text-muted" aria-live="polite">
        {petted ? 'prrr...' : hint}
      </span>
    </div>
  );
};
