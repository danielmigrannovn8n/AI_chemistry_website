'use client';
import { useEffect, useRef } from 'react';

export default function FadingVideo({
  src,
  className,
  style,
}: {
  src: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadingOutRef = useRef(false);
  const rAFRef = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const FADE_MS = 500;
    
    const fadeTo = (targetOpacity: number, durationMS: number) => {
      if (rAFRef.current) cancelAnimationFrame(rAFRef.current);

      const startOpacity = parseFloat(video.style.opacity || '0');
      let startTime: number | null = null;

      const animate = (time: number) => {
        if (startTime === null) startTime = time;
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / durationMS, 1);
        const currentOpacity = startOpacity + (targetOpacity - startOpacity) * Math.sin(progress * Math.PI / 2); // Ease out
        video.style.opacity = currentOpacity.toString();

        if (progress < 1) {
          rAFRef.current = requestAnimationFrame(animate);
        }
      };
      rAFRef.current = requestAnimationFrame(animate);
    };

    const onLoadedData = () => {
      video.style.opacity = '0';
      video.play().catch(console.error);
      fadeTo(1, FADE_MS);
    };

    const onTimeUpdate = () => {
      const duration = video.duration;
      const currentTime = video.currentTime;
      if (!isNaN(duration) && duration > 0) {
        if (!fadingOutRef.current && duration - currentTime <= 0.55 && currentTime > 0) {
          fadingOutRef.current = true;
          fadeTo(0, FADE_MS);
        }
      }
    };

    const onEnded = () => {
      video.style.opacity = '0';
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(console.error);
        fadingOutRef.current = false;
        fadeTo(1, FADE_MS);
      }, 100);
    };

    if (video.readyState >= 2) {
      onLoadedData();
    } else {
      video.addEventListener('loadeddata', onLoadedData);
    }
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);

    return () => {
      if (rAFRef.current) cancelAnimationFrame(rAFRef.current);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      className={className}
      style={{ opacity: 0, ...style }}
      autoPlay
      muted
      playsInline
      preload="auto"
    />
  );
}
