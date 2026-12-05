
import React, { useEffect, useState } from 'react';

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target.closest(
        'button, a, img, .project-card, .trail-photo'
      );

      setHovering(Boolean(target));
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <div
      className={`custom-cursor ${visible ? 'is-visible' : ''} ${
        hovering ? 'is-hovering' : ''
      }`}
      style={{
        '--cursor-x': `${pos.x}px`,
        '--cursor-y': `${pos.y}px`
      }}
    >
      <div className="cursor-glow" />
      <div className="cursor-ring" />
      <div className="cursor-dot" />
    </div>
  );
}
