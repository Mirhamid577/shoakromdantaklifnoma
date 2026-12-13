import { Volume2, VolumeX } from "lucide-react";

export default function MusicButton({ playing, onToggle }) {
  return (
    <div className="fixed bottom-8 right-8 z-[110]">
      <button
        type="button"
        aria-label={playing ? "Musiqani o‘chirish" : "Musiqa"}
        aria-pressed={playing}
        onClick={onToggle}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-night/55 text-gold shadow-2xl backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
      >
        {playing ? (
          <Volume2 size={24} aria-hidden="true" className="animate-pulse" />
        ) : (
          <VolumeX size={24} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
