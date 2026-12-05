
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.article
      className="project-card"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpen(project);
        }
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div className="project-image-wrap">
        <img src={project.image} alt={project.title} />
        <span className="project-open-icon">
          <ArrowUpRight size={20} />
        </span>
      </div>

      <h3>{project.title}</h3>
      <p>{project.type}</p>
    </motion.article>
  );
}
