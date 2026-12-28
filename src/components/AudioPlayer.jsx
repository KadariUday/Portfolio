import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const attemptPlay = async () => {
      if (audioRef.current) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          console.warn("Browser blocked autoplay. Waiting for user interaction.");
          const handleFirstInteraction = () => {
            if (!isPlaying && audioRef.current) {
              audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
              document.removeEventListener('click', handleFirstInteraction);
            }
          };
          document.addEventListener('click', handleFirstInteraction);
          return () => document.removeEventListener('click', handleFirstInteraction);
        }
      }
    };

    attemptPlay();
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} autoPlay loop src="/bg-music.mp3" />
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleMute();
        }}
        className="bg-[#F9FBFD] border border-[#9DB8CA] hover:border-[#1D3547] p-3 transition-colors flex items-center justify-center cursor-pointer"
        aria-label="Toggle Audio"
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-[#1E5F8A]" />
        ) : (
          <VolumeX className="w-5 h-5 text-[#607585]" />
        )}
      </button>
    </div>
  );
};

export default AudioPlayer;
