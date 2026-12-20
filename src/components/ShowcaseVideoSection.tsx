import { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

const SHOWCASE_VIDEO_SRC = '/assets/aistudio/IMG_0155_3f6fefd7.MP4';

export function ShowcaseVideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {
        // Ignore autoplay promise rejections from strict browser policies
      });
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleRestart = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play().catch(() => {});
    setIsPlaying(true);
  };

  return (
    <section
      aria-label="A Glimpse of Our World"
      className="relative overflow-hidden bg-gradient-to-b from-[#1A0408] via-[#340912] to-[#26070D] border-b border-[#DFBC7E]/25"
    >
      {/* Subtle royal jaali texture + warm ambient champagne glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 royal-jaali-bg opacity-70 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] sm:w-[44rem] sm:h-[44rem] rounded-full bg-[radial-gradient(circle,rgba(201,162,91,0.16)_0%,rgba(122,22,40,0.08)_48%,transparent_72%)] pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 lg:py-28">
        {/* Quote & Heading above the video */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto space-y-5 mb-12 lg:mb-16"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#DFBC7E]/70" />
            <span className="text-[11px] tracking-[0.22em] uppercase text-[#DFBC7E]">
              Rimpy Bridal Store · Since 1998
            </span>
            <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#DFBC7E]/70" />
          </div>

          <blockquote className="font-serif italic text-[clamp(1.65rem,3.4vw,2.65rem)] leading-[1.32] text-[#FAF4E8] font-normal">
            “Elegance is not just what you see, it's the feeling you experience.”
          </blockquote>

          <div className="w-20 h-px bg-[#DFBC7E]/65 mx-auto" />

          <h2 className="font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.08] font-medium text-[#DFBC7E] tracking-[0.01em]">
            A Glimpse of Our World
          </h2>
        </motion.div>

        {/* Cinematic Portrait Video Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-[360px] sm:max-w-[430px] lg:max-w-[470px]"
        >
          <div className="p-2.5 sm:p-3 bg-[#24050B]/90 border border-[#DFBC7E]/55 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.92)]">
            <div className="border border-[#DFBC7E]/25 bg-[#120205] overflow-hidden">
              <div className="relative aspect-[9/16] w-full bg-[#120205]">
                <video
                  ref={videoRef}
                  src={SHOWCASE_VIDEO_SRC}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onVolumeChange={(e) =>
                    setIsMuted((e.currentTarget as HTMLVideoElement).muted)
                  }
                  className="w-full h-full object-cover"
                >
                  Your browser does not support video playback.
                </video>
              </div>

              {/* Refined Playback Controls Strip */}
              <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#1F050A] border-t border-[#DFBC7E]/25 text-xs text-[#DFD0B8]">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-1.5 hover:text-[#DFBC7E] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5 text-[#DFBC7E]" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-[#DFBC7E]" />
                  )}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center gap-1.5 hover:text-[#DFBC7E] transition-colors cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="w-3.5 h-3.5 text-[#DFBC7E]" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-[#DFBC7E]" />
                  )}
                  <span>{isMuted ? 'Unmute Sound' : 'Sound On'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 hover:text-[#DFBC7E] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#DFBC7E]" />
                  <span>Replay</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
