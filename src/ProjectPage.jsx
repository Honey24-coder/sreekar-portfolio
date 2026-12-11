
import PhotoTrail from './components/PhotoTrail';
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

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



function Fashion3DGallery({ shoots = [], onSelectShoot }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const stageRef = useRef(null);
  const wheelLocked = useRef(false);
  const wheelTimer = useRef(null);
  const touchStartY = useRef(0);
  const touchMoved = useRef(false);
  const suppressClick = useRef(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || shoots.length < 2) return;

    const moveCard = (direction) => {
      if (wheelLocked.current) return;

      wheelLocked.current = true;

      setActivePhoto((current) =>
        direction > 0
          ? (current + 1) % shoots.length
          : (current - 1 + shoots.length) % shoots.length
      );

      clearTimeout(wheelTimer.current);
      wheelTimer.current = window.setTimeout(() => {
        wheelLocked.current = false;
      }, 850);
    };

    const handleWheel = (event) => {
      if (Math.abs(event.deltaY) < 8) return;

      event.preventDefault();
      moveCard(event.deltaY > 0 ? 1 : -1);
    };

    const handleTouchStart = (event) => {
      if (event.touches.length !== 1) return;

      touchStartY.current = event.touches[0].clientY;
      touchMoved.current = false;
    };

    const handleTouchMove = (event) => {
      if (event.touches.length !== 1) return;

      const difference =
        touchStartY.current - event.touches[0].clientY;

      if (Math.abs(difference) > 10) {
        touchMoved.current = true;
        event.preventDefault();
      }
    };

    const handleTouchEnd = (event) => {
      if (!touchMoved.current || !event.changedTouches.length) return;

      const endY = event.changedTouches[0].clientY;
      const difference = touchStartY.current - endY;

      if (Math.abs(difference) > 45) {
        suppressClick.current = true;
        moveCard(difference > 0 ? 1 : -1);

        window.setTimeout(() => {
          suppressClick.current = false;
        }, 400);
      }

      touchMoved.current = false;
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    stage.addEventListener('touchstart', handleTouchStart, { passive: true });
    stage.addEventListener('touchmove', handleTouchMove, { passive: false });
    stage.addEventListener('touchend', handleTouchEnd);
    stage.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      stage.removeEventListener('wheel', handleWheel);
      stage.removeEventListener('touchstart', handleTouchStart);
      stage.removeEventListener('touchmove', handleTouchMove);
      stage.removeEventListener('touchend', handleTouchEnd);
      stage.removeEventListener('touchcancel', handleTouchEnd);

      clearTimeout(wheelTimer.current);
      wheelLocked.current = false;
    };
  }, [shoots.length]);

  if (!shoots.length) return null;

  const getOffset = (index) => {
    const total = shoots.length;
    let offset = index - activePhoto;

    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    return offset;
  };

  return (
    <section className="fashion-3d-gallery">
      <div className="fashion-3d-heading">
        <p className="eyebrow">MODEL & FASHION / VISUAL ARCHIVE</p>
        <h2>Beyond the frame<span>.</span></h2>
        <p>Select a model to explore their complete collection.</p>
      </div>

      <div ref={stageRef} className="fashion-3d-stage">
        {shoots.map((shoot, index) => {
          const offset = getOffset(index);
          const isActive = offset === 0;
          const distance = Math.abs(offset);

          return (
            <motion.button
              type="button"
              key={shoot.id}
              className={`fashion-3d-card ${isActive ? 'is-active' : ''}`}
              onClick={() => {
                if (suppressClick.current) return;

                if (isActive) {
                  onSelectShoot(shoot);
                } else {
                  setActivePhoto(index);
                }
              }}
              initial={false}
              animate={{
                x: `${offset * 110}%`,
                scale: isActive ? 1 : Math.max(0.72, 0.88 - distance * 0.06),
                rotateY: offset * -18,
                z: isActive ? 50 : -distance * 60,
                opacity: distance > 2 ? 0 : 1,
              }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                zIndex: 20 - distance,
                pointerEvents: distance > 2 ? 'none' : 'auto',
                willChange: 'transform',
              }}
              aria-label={`Open ${shoot.title} gallery`}
            >
              <img
                src={shoot.cover}
                alt={shoot.title}
                loading="lazy"
                draggable={false}
              />

              <span className="fashion-3d-card-number">
                {String(index + 1).padStart(2, '0')}
              </span>
            </motion.button>
          );
        })}
      </div>

      <p className="fashion-3d-open-hint">
        SCROLL OR SWIPE TO EXPLORE · TAP TO VIEW COLLECTION
      </p>
    </section>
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

function FashionShootPage({ shoot, onBack }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  if (!shoot) return null;

  return (
    <motion.section
      className="fashion-shoot-page"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 25 }}
      transition={{ duration: 0.5 }}
    >
      <div className="fashion-shoot-topbar">
        <button
          type="button"
          className="fashion-shoot-back"
          onClick={onBack}
        >
          <ArrowLeft size={18} />
          <span>BACK TO MODEL COLLECTION</span>
        </button>

        <span className="fashion-shoot-label">
          FASHION / {shoot.id.toUpperCase()}
        </span>
      </div>

      <header className="fashion-shoot-hero">
        <p className="eyebrow">{shoot.category}</p>
        <h1>{shoot.title}<span>.</span></h1>
        <p> A visual story told through style, character and light.</p>
      </header>

      <div className="fashion-shoot-grid">
        {shoot.photos.map((photo, index) => (
          <motion.button
            type="button"
            className="fashion-shoot-photo"
            key={photo}
            onClick={() => setSelectedPhoto(index)}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={photo}
              alt={`${shoot.title} photograph ${index + 1}`}
              loading="lazy"
            />
            <span>{String(index + 1).padStart(2, '0')}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            className="fashion-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              type="button"
              className="fashion-lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close image"
            >
              ×
            </button>

            <button
              type="button"
              className="fashion-lightbox-arrow"
              onClick={(event) => {
                event.stopPropagation();
                setSelectedPhoto(
                  (selectedPhoto - 1 + shoot.photos.length) %
                  shoot.photos.length
                );
              }}
              aria-label="Previous image"
            >
              ←
            </button>

            <img
              src={shoot.photos[selectedPhoto]}
              alt={`${shoot.title} photograph ${selectedPhoto + 1}`}
              onClick={(event) => event.stopPropagation()}
            />

            <button
              type="button"
              className="fashion-lightbox-arrow"
              onClick={(event) => {
                event.stopPropagation();
                setSelectedPhoto(
                  (selectedPhoto + 1) % shoot.photos.length
                );
              }}
              aria-label="Next image"
            >
              →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}


export default function ProjectPage({ project, onBack }) {
  const [selectedShoot, setSelectedShoot] = useState(null);

  if (!project) return null;

  return (
    <main className={`project-page layout-${project.layout || 'default'}`}>
      <AnimatePresence mode="wait" initial={false}>
        {selectedShoot ? (
          <FashionShootPage
            key={selectedShoot.id}
            shoot={selectedShoot}
            onBack={() => setSelectedShoot(null)}
          />
        ) : (
          <motion.div
            key="project-overview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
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

            {project.layout === 'fashion-3d' ? (
              <>
                <Fashion3DGallery
                  shoots={project.shoots || []}
                  onSelectShoot={setSelectedShoot}
                />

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
            ) : project.layout === 'small-events-gallery' ? (
              <SmallEventsLayout project={project} />
            ) : project.layout === 'photo-trail' ? (
              <PhotoGallery
                photos={
                  project.events?.flatMap(event => event.photos || []) || []
                }
              />
            ) : project.layout === 'college-events' ? (
              <CollegeEventsLayout project={project} />
            ) : (
              <MediaSections project={project} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
