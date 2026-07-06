import React, { useEffect, useRef, useState } from "react";

interface FadingVideoProps {
  src: string | string[];
  className?: string;
  style?: React.CSSProperties;
}

export default function FadingVideo({ src, className, style }: FadingVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const isFadingOutRef = useRef(false);
  const fadeAnimationRef = useRef<number | null>(null);

  // Resolve the current source
  const currentSrc = Array.isArray(src) ? src[currentIndex] : src;

  // Cleanup potential running animations
  useEffect(() => {
    return () => {
      if (fadeAnimationRef.current) {
        cancelAnimationFrame(fadeAnimationRef.current);
      }
    };
  }, []);

  // Whenever the src itself changes as a prop, reset index
  useEffect(() => {
    setCurrentIndex(0);
    isFadingOutRef.current = false;
    if (videoRef.current) {
      videoRef.current.style.opacity = "0";
    }
  }, [src]);

  const animateOpacity = (
    from: number,
    to: number,
    duration: number,
    callback?: () => void
  ) => {
    if (fadeAnimationRef.current) {
      cancelAnimationFrame(fadeAnimationRef.current);
    }

    const startTime = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentOpacity = from + (to - from) * progress;

      if (videoRef.current) {
        videoRef.current.style.opacity = String(currentOpacity);
      }

      if (progress < 1) {
        fadeAnimationRef.current = requestAnimationFrame(frame);
      } else {
        if (callback) callback();
      }
    };

    fadeAnimationRef.current = requestAnimationFrame(frame);
  };

  const handleLoadedData = () => {
    isFadingOutRef.current = false;
    // Fade in over 500ms
    animateOpacity(0, 1, 500);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    const remainingTime = video.duration - video.currentTime;

    // When remaining time <= 0.55s, trigger fade out over 550ms
    if (remainingTime <= 0.55 && !isFadingOutRef.current && video.duration > 0) {
      isFadingOutRef.current = true;
      animateOpacity(1, 0, 550);
    }
  };

  const handleEnded = () => {
    const video = videoRef.current;
    if (!video) return;

    if (Array.isArray(src)) {
      // Advance index
      const nextIndex = (currentIndex + 1) % src.length;
      setCurrentIndex(nextIndex);
      isFadingOutRef.current = false;
      // Load next index
      video.src = src[nextIndex];
      video.load();
      video.play().catch((err) => console.log("Play interrupted or blocked:", err));
    } else {
      // Loop single source
      video.currentTime = 0;
      isFadingOutRef.current = false;
      video.play().catch((err) => console.log("Play interrupted or blocked:", err));
      animateOpacity(0, 1, 500);
    }
  };

  return (
    <video
      id="fading-bg-video"
      ref={videoRef}
      src={currentSrc}
      className={`${className}`}
      style={{
        opacity: 0,
        transition: "none", // Handled directly in requestAnimationFrame
        ...style,
      }}
      autoPlay
      muted
      playsInline
      preload="auto"
      onLoadedData={handleLoadedData}
      onTimeUpdate={handleTimeUpdate}
      onEnded={handleEnded}
    />
  );
}
