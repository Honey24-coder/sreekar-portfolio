
import PhotoTrail from './components/PhotoTrail';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

function PhotoGallery({ photos = [], className = '' }) {
  if (!photos.length) return null;

  return (
    <div className={`project-photo-grid ${className}`}>
      {photos.map((photo, index) => (
        <motion.figure
          className="project-photo"
          key={`${photo}-${index}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
        >
          <img
            src={photo}
            alt={`Project photograph ${index + 1}`}
            loading="lazy"
          />
          <span className="photo-number">
            {String(index + 1).padStart(2, '0')}
          </span>
        </motion.figure>
      ))}
    </div>
  );
}

function VideoGallery({ items = [], vertical = false }) {
  if (!items.length) return null;

  return (
    <div className={`project-video-grid ${vertical ? 'vertical-videos' : ''}`}>
      {items.map((video, index) => (
        <motion.article
          className="project-video-card"
          key={`${video.src}-${index}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
        >
          <div className="project-video-frame">
            <video
              controls
              playsInline
              preload="metadata"
              poster={video.thumbnail || undefined}
            >
              <source src={video.src} type="video/mp4" />
              Your browser does not support video playback.
            </video>
          </div>

          <div className="project-video-caption">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{video.title || 'Untitled video'}</h3>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

function MediaSections({ project }) {
  return (
    <>
      {project.photos?.length > 0 && (
        <section className="project-media-section">
          <div className="project-section-heading">
            <p className="eyebrow">THE MOMENTS</p>
            <h2>Frames from the story<span>.</span></h2>
          </div>
          <PhotoGallery photos={project.photos} />
        </section>
      )}

      {project.reels?.length > 0 && (
        <section className="project-media-section">
          <div className="project-section-heading">
            <p className="eyebrow">VERTICAL STORIES</p>
            <h2>Reels &amp; short films<span>.</span></h2>
          </div>
          <VideoGallery items={project.reels} vertical />
        </section>
      )}

      {project.videos?.length > 0 && (
        <section className="project-media-section">
          <div className="project-section-heading">
            <p className="eyebrow">MOVING PICTURES</p>
            <h2>Watch the film<span>.</span></h2>
          </div>
          <VideoGallery items={project.videos} />
        </section>
      )}
    </>
  );
}

function CollegeEventsLayout({ project }) {
  return (
    <div className="college-events-layout">

      <div className="college-project-intro">
        <div>
          <p className="eyebrow">CAMPUS LIFE / EVENT COVERAGE</p>
          <h2>
            A collection of<br />
            unforgettable moments<span>.</span>
          </h2>
        </div>

        <p className="college-project-description">
          {project.description}
        </p>
      </div>

      {project.events?.length > 0 ? (
        project.events.map((event, index) => (
          <motion.section
            className={`college-event-wall event-wall-${index % 4}`}
            key={event.id || `${event.title}-${index}`}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65 }}
          >

            <div className="college-event-heading">
              <div>
                <p className="eyebrow">
                  SELECTED EVENT / {String(index + 1).padStart(2, '0')}
                  {event.date ? ` — ${event.date}` : ''}
                </p>

                <h2>{event.title}</h2>
              </div>

              <p className="college-event-description">
                {event.description}
              </p>
            </div>

            {event.photos?.length > 0 && (
              <div className="poster-wall">
                {event.photos.map((photo, photoIndex) => (
                  <motion.figure
                    className={`poster-card poster-${photoIndex % 5}`}
                    key={`${photo}-${photoIndex}`}
                    initial={{ opacity: 0, y: 35, rotate: 0 }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      rotate: [0, photoIndex % 2 === 0 ? -2 : 2, photoIndex % 2 === 0 ? -2 : 2],
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.7,
                      delay: photoIndex * 0.1,
                    }}
                  >
                    <div className="poster-pin" />

                    <img
                      src={photo}
                      alt={`${event.title} photograph ${photoIndex + 1}`}
                      loading="lazy"
                    />

                    <figcaption>
                      <span>FRAME / {String(photoIndex + 1).padStart(2, '0')}</span>
                      <span>{event.title}</span>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            )}

            {event.reels?.length > 0 && (
              <div className="event-video-section">
                <p className="eyebrow">MOVING MOMENTS / REELS</p>
                <VideoGallery items={event.reels} vertical />
              </div>
            )}

            {event.videos?.length > 0 && (
              <div className="event-video-section">
                <p className="eyebrow">CINEMATIC STORIES / FILMS</p>
                <VideoGallery items={event.videos} />
              </div>
            )}

          </motion.section>
        ))
      ) : (
        <p className="project-empty-message">
          Event galleries will appear here once you add them to data.js.
        </p>
      )}

    </div>
  );
}

function SmallEventGallery({ event, index }) {
  const [activePhoto, setActivePhoto] = useState(0);

  const photos = event.photos || [];

  if (!photos.length) return null;

  const nextPhoto = () => {
    setActivePhoto((current) => (current + 1) % photos.length);
  };

  return (
    <section className="small-event-gallery">
      <div className="small-event-heading">
        <p className="eyebrow">
          SMALL EVENTS / {String(index + 1).padStart(2, '0')}
        </p>
        <h2>{event.title}</h2>
      </div>

      <button
        type="button"
        className="small-event-photo-button"
        onClick={nextPhoto}
        aria-label="Show next photograph"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={photos[activePhoto]}
            src={photos[activePhoto]}
            alt={`${event.title} photograph ${activePhoto + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          />
        </AnimatePresence>

        <span className="small-event-tap-hint">
          TAP TO EXPLORE ↗
        </span>
      </button>

      <div className="small-event-counter">
        <span>
          {String(activePhoto + 1).padStart(2, '0')}
          {' / '}
          {String(photos.length).padStart(2, '0')}
        </span>
        <span>CLICK OR TAP TO CHANGE PHOTO</span>
      </div>
    </section>
  );
}

function SmallEventsLayout({ project }) {
  return (
    <div className="small-events-layout">
      {project.events?.map((event, index) => (
        <SmallEventGallery
          key={event.id || index}
          event={event}
          index={index}
        />
      ))}
    </div>
  );
}

export default function ProjectPage({ project, onBack }) {
  if (!project) return null;

  return (
    <main className={`project-page layout-${project.layout || 'default'}`}>
      <button className="project-back-button" onClick={onBack}>
        <ArrowLeft size={18} />
        <span>BACK TO WORK</span>
      </button>

      <section className="project-page-hero">
        <p className="eyebrow">SELECTED WORK / PROJECT</p>
        <h1>{project.title}</h1>

        {project.description && (
          <p className="project-page-description">
            {project.description}
          </p>
        )}

        {project.image && (
          <img
            className="project-page-cover"
            src={project.image}
            alt={project.title}
          />
        )}
      </section>

      {project.layout === 'small-events-gallery' ? (
  <SmallEventsLayout project={project} />
) : project.layout === 'photo-trail' ? (
  <PhotoGallery
    photos={project.events?.flatMap(event => event.photos || []) || []}
  />
) : project.layout === 'college-events' ? (
  <CollegeEventsLayout project={project} />
) : (
  <MediaSections project={project} />
)}
    </main>
  );
}

