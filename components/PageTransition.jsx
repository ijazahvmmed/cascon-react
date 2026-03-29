'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

export default function PageTransition({ children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: 'power2.out' }
      );
    });

    return () => ctx.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
