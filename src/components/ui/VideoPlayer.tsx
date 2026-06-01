'use client';

import { useState, useRef } from 'react';
import { Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';

type VideoPlayerProps = {
  src: string;
  poster?: string;
  title: string;
  duration?: string;
  className?: string;
};

export function VideoPlayer({ src, poster, title, duration, className }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlayPause = () => {
    if (!videoRef.current) return;

    if (!hasStarted) setHasStarted(true);

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      setIsLoading(true);
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setIsLoading(false);
      }).catch(() => {
        setIsLoading(false);
      });
    }
  };

  return (
    <div
      className={cn(
        'relative group rounded-sm overflow-hidden bg-card aspect-video cursor-pointer',
        className
      )}
      onClick={togglePlayPause}
      role="button"
      tabIndex={0}
      aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          togglePlayPause();
        }
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="none"
        className="w-full h-full object-cover"
        onEnded={() => {
          setIsPlaying(false);
          setHasStarted(false);
        }}
        onClick={(e) => e.stopPropagation()}
      />

      {/* Dark overlay when not playing */}
      {!isPlaying && (
        <div className="absolute inset-0 bg-background/40" />
      )}

      {/* Play / Pause overlay button */}
      <div
        className={cn(
          'absolute inset-0 flex items-center justify-center transition-opacity duration-200',
          isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
        )}
      >
        <div className="w-16 h-16 rounded-full bg-accent/90 hover:bg-accent flex items-center justify-center shadow-[0_0_30px_hsl(44_55%_54%_/_0.4)] transition-all duration-200 hover:scale-105">
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-background/80 border-t-transparent rounded-full animate-spin" />
          ) : isPlaying ? (
            <Pause className="text-background" size={22} />
          ) : (
            <Play className="text-background ml-1" size={22} />
          )}
        </div>
      </div>

      {/* Duration badge */}
      {duration && !hasStarted && (
        <span className="absolute bottom-3 right-3 bg-background/80 backdrop-blur-sm text-foreground/80 text-xs px-2 py-1 rounded-sm font-mono">
          {duration}
        </span>
      )}
    </div>
  );
}