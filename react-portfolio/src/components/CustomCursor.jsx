import { useEffect } from 'react';

export default function CustomCursor() {
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    const dot = document.getElementById('cursor-dot');
    if (!cursor || !dot) return;

    let mx = -100, my = -100, cx = -100, cy = -100;
    let firstMove = true;
    let isTouchDevice = false;

    const disableCursor = () => {
      if (isTouchDevice) return;
      isTouchDevice = true;
      document.body.classList.add('touch-device');
      cursor.style.display = 'none';
      dot.style.display = 'none';
    };

    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) disableCursor();
    window.addEventListener('touchstart', disableCursor, { passive: true });

    const onMouseMove = (e) => {
      if (isTouchDevice) return;
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
      if (firstMove) { cx = mx; cy = my; cursor.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`; firstMove = false; }
    };

    const onMouseLeave = () => { cursor.style.opacity = '0'; dot.style.opacity = '0'; };
    const onMouseEnter = () => { cursor.style.opacity = '1'; dot.style.opacity = '1'; };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    const interactives = 'a,button,.ftab,.proj-card,.project-featured,.stat-chip,.comp-card,.fact-item,.social-btn,.edu-card';
    const onOver = (e) => {
      if (isTouchDevice) return;
      if (e.target.closest(interactives)) { cx = mx; cy = my; cursor.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`; cursor.classList.add('hover'); }
    };
    const onOut = (e) => {
      if (isTouchDevice) return;
      if (e.target.closest(interactives) && !e.relatedTarget?.closest(interactives)) cursor.classList.remove('hover');
    };
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    let raf;
    const animate = () => {
      if (!isTouchDevice && !firstMove) {
        cx += (mx - cx) * 0.85;
        cy += (my - cy) * 0.85;
        cursor.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      window.removeEventListener('touchstart', disableCursor);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div id="cursor"></div>
      <div id="cursor-dot"></div>
    </>
  );
}
