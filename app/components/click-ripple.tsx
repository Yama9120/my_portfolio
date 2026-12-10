'use client';

import { useEffect } from 'react';

/** クリックした位置に差し色の波紋を1つ広げる。DOMを直接足すだけなので再描画は起きない。 */
export default function ClickRipple() {
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const ring = document.createElement('span');
      ring.className = 'click-ripple';
      ring.style.left = `${event.clientX}px`;
      ring.style.top = `${event.clientY}px`;
      ring.addEventListener('animationend', () => ring.remove());
      document.body.appendChild(ring);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return null;
}
