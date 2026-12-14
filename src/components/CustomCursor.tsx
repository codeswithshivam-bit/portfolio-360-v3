import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [label, setLabel] = useState('');
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const sx = useSpring(mx, { damping: 28, stiffness: 350, mass: 0.4 });
  const sy = useSpring(my, { damping: 28, stiffness: 350, mass: 0.4 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: MouseEvent) => { mx.set(e.clientX); my.set(e.clientY); if (!visible) setVisible(true); };
    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const tag = el.closest('[data-cursor]')?.getAttribute('data-cursor');
      const link = el.closest('a, button, [role="button"]');
      setLabel(tag || '');
      setHover(Boolean(tag || link));
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseover', onOver); };
  }, [visible, mx, my]);

  if (!visible) return null;
  const size = label ? 72 : hover ? 40 : 10;

  return (
    <motion.div
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{ width: size, height: size }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:flex items-center justify-center rounded-full border border-white/60 bg-white/10 backdrop-blur-[2px] mix-blend-difference"
    >
      {label && <span className="text-[10px] font-mono-code font-medium tracking-widest text-white uppercase">{label}</span>}
    </motion.div>
  );
};
