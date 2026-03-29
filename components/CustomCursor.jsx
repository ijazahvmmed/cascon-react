'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };

    let rafId;
    function update() {
      current.current.x += (target.current.x - current.current.x) * 0.15;
      current.current.y += (target.current.y - current.current.y) * 0.15;
      cursor.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`;
      rafId = requestAnimationFrame(update);
    }

    document.addEventListener('mousemove', handleMouseMove);
    rafId = requestAnimationFrame(update);

    // Listen for data-cursor elements
    const handleEnter = (e) => {
      const card = e.currentTarget;
      cursor.textContent = card.dataset.cursor || 'View';
      cursor.classList.add('visible');
    };
    const handleLeave = () => {
      cursor.classList.remove('visible');
    };

    const cards = document.querySelectorAll('[data-cursor]');
    cards.forEach((card) => {
      card.addEventListener('mouseenter', handleEnter);
      card.addEventListener('mouseleave', handleLeave);
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
      cards.forEach((card) => {
        card.removeEventListener('mouseenter', handleEnter);
        card.removeEventListener('mouseleave', handleLeave);
      });
    };
  }, []);

  return (
    <div className="custom-cursor" id="custom-cursor" ref={cursorRef}>
      View
    </div>
  );
}
