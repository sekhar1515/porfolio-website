import { useEffect } from 'react';

/** Fixed atmospheric layer: drifting aurora, grid, grain and a cursor-following glow. */
export default function Background() {
  useEffect(() => {
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
        document.documentElement.style.setProperty('--my', `${e.clientY}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="aurora-blob aurora-1 w-[55vw] h-[55vw] -top-[20vw] -left-[10vw]" style={{ background: 'radial-gradient(circle, #ff8a1c 0%, transparent 65%)', opacity: 0.28 }} />
      <div className="aurora-blob aurora-2 w-[50vw] h-[50vw] top-[10vh] -right-[15vw]" style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 65%)', opacity: 0.25 }} />
      <div className="aurora-blob aurora-3 w-[45vw] h-[45vw] top-[60vh] left-[20vw]" style={{ background: 'radial-gradient(circle, #2dd4bf 0%, transparent 65%)', opacity: 0.12 }} />
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 spot-follow" />
      <div className="absolute inset-0 grain" />
      <div className="absolute inset-x-0 bottom-0 h-[40vh] bg-gradient-to-t from-night to-transparent" />
    </div>
  );
}
