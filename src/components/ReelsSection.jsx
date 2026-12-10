
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import './ReelsSection.css';




export default function ReelsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reels, setReels] = useState([]);

useEffect(() => {
  const loadReels = async () => {
    const { data, error } = await supabase
      .from('homepage_reels')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Could not load homepage reels:', error);
      return;
    }

    const bucket = 'portfolio-media';

    setReels(
      (data || []).map((reel) => ({
        ...reel,
        src: supabase.storage.from(bucket).getPublicUrl(reel.storage_path).data.publicUrl,
        thumbnail: reel.thumbnail_path
          ? supabase.storage.from(bucket).getPublicUrl(reel.thumbnail_path).data.publicUrl
          : '',
        projectTitle: 'FEATURED REELS',
      }))
    );
  };

  loadReels();
}, []);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const videoRefs = useRef([]);
  const dragStartX = useRef(null);
  const suppressClick = useRef(false);

  const total = reels.length;

  const getOffset = (index) => {
    let offset = index - activeIndex;

    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    return offset;
  };

  const goTo = (index) => {
    if (!total) return;
    setActiveIndex((index + total) % total);
  };

  const goNext = () => goTo(activeIndex + 1);
  const goPrevious = () => goTo(activeIndex - 1);

  // Drag controls
  const handlePointerDown = (event) => {
    if (event.button !== 0) return;

    dragStartX.current = event.clientX;
    suppressClick.current = false;
    setIsDragging(false);

    event.currentTarget.setPointerCapture(event.pointerId);
  };

 
const handlePointerUp = (event) => {
  if (dragStartX.current === null) return;

  const difference = event.clientX - dragStartX.current;

  if (Math.abs(difference) > 55) {
    suppressClick.current = true;

    if (difference < 0) {
      goNext();
    } else {
      goPrevious();
    }
  }

  dragStartX.current = null;
};


  const handlePointerCancel = () => {
    dragStartX.current = null;
    setIsDragging(false);
  };

  const handleClickCapture = (event) => {
    if (suppressClick.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick.current = false;
    }
  };

  // Pause inactive videos
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index !== activeIndex) {
        video.pause();
        video.currentTime = 0;
      }
    });

    setIsPlaying(false);
  }, [activeIndex]);

  useEffect(() => {
    return () => {
      videoRefs.current.forEach((video) => video?.pause());
    };
  }, []);

  // Play / pause
  const togglePlay = async () => {
    const video = videoRefs.current[activeIndex];

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Could not play reel:', error);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  // Mute / unmute
 
const toggleMute = () => {
  const video = videoRefs.current[activeIndex];
  if (!video) return;

  const nextMuted = !video.muted;

  video.muted = nextMuted;
  setIsMuted(nextMuted);
};


  if (total === 0) return null;

  return (
    <section className="reels-section section-pad" id="reels">

      <div className="reels-heading">
        <motion.div
          className="reels-heading-copy"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="reels-eyebrow">
            <span className="reels-eyebrow-dot" />
            THE MOVING FRAME
          </span>

          <h2>
            Reels & <span>Motion.</span>
          </h2>

          <p>
            A collection of moments, stories and experiences
            captured through my lens.
          </p>
        </motion.div>

        <div className="reels-heading-note">
          <span>SELECTED MOTION WORK</span>
          <span>2025 — 2026</span>
        </div>
      </div>

      <div
        className={`reels-stage ${isDragging ? 'is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClickCapture={handleClickCapture}
      >
        <div className="reels-orbit orbit-one" />
        <div className="reels-orbit orbit-two" />

        <div className="reels-carousel">
          {reels.map((reel, index) => {
            const offset = getOffset(index);
            const isActive = offset === 0;

            return (
              <motion.article
                key={`${reel.projectTitle}-${reel.src}`}
                className={`reel-card ${isActive ? 'is-active' : ''}`}
                animate={{
                  x: offset * 205,
                  scale: isActive
                    ? 1
                    : Math.max(0.68, 1 - Math.abs(offset) * 0.13),
                  rotateY: offset * -13,
                  opacity: Math.abs(offset) > 2 ? 0 : 1,
                  zIndex: 10 - Math.abs(offset),
                }}
                transition={{
                  type: 'spring',
                  stiffness: 100,
                  damping: 18,
                }}
                onClick={() => {
                  if (!isActive) goTo(index);
                }}
              >
                <div className="reel-video-wrap">

                  <video
                    ref={(element) => {
                      videoRefs.current[index] = element;
                    }}
                    src={reel.src}
                    poster={reel.thumbnail}
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleMute();
                    }}
                    style={{ cursor: 'pointer' }}
                    onEnded={() => setIsPlaying(false)}
                    onPlay={() => {
                      if (isActive) setIsPlaying(true);
                    }}
                    onPause={() => {
                      if (isActive) setIsPlaying(false);
                    }}
                  />

                  <div className="reel-video-overlay" />

                  {isActive && (
                   
<button
  type="button"
  className="reel-play-button"
  onPointerDown={(event) => event.stopPropagation()}
  onClick={(event) => {
    event.preventDefault();
    event.stopPropagation();
    togglePlay();
  }}
  aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
>


                      {isPlaying ? (
                        <Pause size={22} fill="currentColor" />
                      ) : (
                        <Play size={22} fill="currentColor" />
                      )}
                    </button>
                  )}

                  <div className="reel-card-top">
                    <span>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="reel-live-dot" />
                  </div>

                  <div className="reel-card-bottom">
                    <span>{reel.projectTitle}</span>
                    <h3>{reel.title}</h3>
                  </div>

                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <div className="reels-controls">

        <div className="reels-counter">
          <span className="reels-current-number">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>

          <span className="reels-counter-line" />

          <span>{String(total).padStart(2, '0')}</span>
        </div>

        <div className="reels-control-buttons">

          <button
            className="reel-sound-button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute videos' : 'Mute videos'}
          >
            {isMuted ? (
              <VolumeX size={18} />
            ) : (
              <Volume2 size={18} />
            )}

            <span>{isMuted ? 'SOUND OFF' : 'SOUND ON'}</span>
          </button>

          <button
            className="reel-arrow"
            onClick={goPrevious}
            aria-label="Previous reel"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            className="reel-arrow"
            onClick={goNext}
            aria-label="Next reel"
          >
            <ChevronRight size={22} />
          </button>

        </div>
      </div>

      <div className="reels-bottom-note">
        <span>CAPTURED. CREATED. EXPERIENCED.</span>
        <span>DRAG TO EXPLORE</span>
      </div>

    </section>
  );
}
