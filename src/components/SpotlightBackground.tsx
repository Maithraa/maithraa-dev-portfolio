import { useEffect, useState } from 'react';

export function SpotlightBackground() {
  const [pos, setPos] = useState({ x: 50, y: 20 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setPos({ x, y });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Engineering Dot Matrix */}
      <div className="bg-dot-grid absolute inset-0 opacity-70" />

      {/* Interactive Cursor Spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(650px circle at ${pos.x}% ${pos.y}%, rgba(34, 211, 238, 0.10), transparent 65%)`,
        }}
      />

      {/* Ambient Aurora Mesh */}
      <div className="absolute -left-32 -top-32 h-[460px] w-[460px] rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/15 animate-pulse-slow" />
      <div className="absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[120px] dark:bg-indigo-500/15 animate-pulse-slow" />
      <div className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/10" />
    </div>
  );
}
