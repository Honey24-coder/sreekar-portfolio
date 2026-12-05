
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function GlobalCursor() {
  const [position, setPosition] = useState({
    x: -200,
    y: -200
  });

  const [visible, setVisible] = useState(false);

  return (
    <div
      className="global-cursor"
      onMouseMove={(e) => {
        setPosition({
          x: e.clientX,
          y: e.clientY
        });
        setVisible(true);
      }}
      onMouseLeave={() => setVisible(false)}
    >
      <motion.div
        className="global-cursor-glow"
        animate={{
          x: position.x,
          y: position.y,
          opacity: visible ? 1 : 0
        }}
        transition={{
          type: 'spring',
          stiffness: 70,
          damping: 25,
          mass: 0.7
        }}
      />

      <motion.div
        className="global-cursor-dot"
        animate={{
          x: position.x,
          y: position.y,
          opacity: visible ? 1 : 0
        }}
        transition={{
          type: 'spring',
          stiffness: 250,
          damping: 20
        }}
      />
    </div>
  );
}
