
import React from 'react';
import { motion } from 'framer-motion';

export default function PhotoTrail({ photos = [] }) {
  if (!photos.length) return null;

  return (
    <section className="photo-trail">

      <div className="photo-trail-heading">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          NAGARJUNA / VISUAL ARCHIVE
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          40 frames. <span>Countless memories.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          A visual journey through the celebrations, people and moments.
        </motion.p>
      </div>

      <div className="photo-trail-grid">
        {photos.map((photo, index) => (
          <motion.figure
            key={`${photo}-${index}`}
            className={`trail-photo trail-photo-${index % 6}`}
            initial={{ opacity: 0, y: 60, rotate: index % 2 === 0 ? -3 : 3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.8,
              delay: (index % 3) * 0.12,
              ease: 'easeOut'
            }}
          >
            <img
              src={photo}
              alt={`Nagarjuna event photograph ${index + 1}`}
              loading="lazy"
            />
            <figcaption>
              FRAME / {String(index + 1).padStart(2, '0')}
            </figcaption>
          </motion.figure>
        ))}
      </div>

    </section>
  );
}
