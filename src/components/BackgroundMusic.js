import React, { forwardRef, useEffect, useRef, useState } from 'react';
import musicSrc from '../assets/bg-music.mp3';
import './BackgroundMusic.css';

const BackgroundMusic = forwardRef((props, ref) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const bgMusicToggleRef = useRef(null);

  const setTogglePressed = (pressed) => {
    if (bgMusicToggleRef.current) {
      bgMusicToggleRef.current.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
    const headerBtn = document.getElementById('bg-music-toggle');
    if (headerBtn) headerBtn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
  };

  const initBackgroundMusic = () => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = 0.3;
    el.currentTime = 13;
    el.muted = true;
    el.play().then(() => {
      setIsPlaying(true);
      setTogglePressed(true);
    }).catch(() => {
      // wait for interaction
    });
  };

  const toggleMusic = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setIsPlaying(true);
      setTogglePressed(true);
    } else {
      el.pause();
      setIsPlaying(false);
      setTogglePressed(false);
    }
  };

  const handleNearEndLoop = () => {
    const el = audioRef.current;
    if (!el || !el.duration) return;
    // If within last 80ms, jump back to 13s to avoid audible gap
    if (el.currentTime >= el.duration - 0.08) {
      el.currentTime = 13;
      // play() may not be necessary if continuing, but ensure playback
      if (el.paused) el.play().catch(() => {});
    }
  };

  const enableOnFirstInteraction = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused || el.muted) {
      el.muted = false;
      el.volume = 0.3;
      el.play().then(() => {
        setIsPlaying(true);
        setTogglePressed(true);
      }).catch(() => {});
    }
    window.removeEventListener('click', enableOnFirstInteraction);
    window.removeEventListener('scroll', enableOnFirstInteraction);
    window.removeEventListener('keydown', enableOnFirstInteraction);
  };

  useEffect(() => {
    if (ref) {
      ref.current = { initBackgroundMusic };
    }

    window.addEventListener('click', enableOnFirstInteraction, { once: true });
    window.addEventListener('scroll', enableOnFirstInteraction, { once: true });
    window.addEventListener('keydown', enableOnFirstInteraction, { once: true });

    const headerBtn = document.getElementById('bg-music-toggle');
    if (headerBtn) headerBtn.addEventListener('click', toggleMusic);

    const el = audioRef.current;
    if (el) {
      el.addEventListener('timeupdate', handleNearEndLoop);
    }

    return () => {
      window.removeEventListener('click', enableOnFirstInteraction);
      window.removeEventListener('scroll', enableOnFirstInteraction);
      window.removeEventListener('keydown', enableOnFirstInteraction);
      if (headerBtn) headerBtn.removeEventListener('click', toggleMusic);
      if (el) {
        el.removeEventListener('timeupdate', handleNearEndLoop);
      }
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} preload="auto">
        <source src={musicSrc} type="audio/mpeg" />
      </audio>
      <button
        ref={bgMusicToggleRef}
        className="bg-music-toggle"
        aria-label="Toggle background music"
        aria-pressed={isPlaying}
        onClick={toggleMusic}
      >
        <span className="icon-music"></span>
      </button>
    </>
  );
});

BackgroundMusic.displayName = 'BackgroundMusic';

export default BackgroundMusic;
