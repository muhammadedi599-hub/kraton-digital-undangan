"use client";

interface FloatingControlsProps {
  audioEnabled: boolean;
  audioTitle: string;
  isPlaying: boolean;
  onToggleAudio: () => void;
}

// Minimal spinning vinyl/gong disc in the bottom-right corner matching
// commercial Indonesian digital invitations (unobtrusive, 44x44px tap target).
export function FloatingControls({
  audioEnabled,
  audioTitle,
  isPlaying,
  onToggleAudio,
}: FloatingControlsProps) {
  if (!audioEnabled) return null;

  return (
    <div className="sogan-dark fixed right-4 bottom-5 z-40">
      <button
        type="button"
        onClick={onToggleAudio}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? `Jeda musik latar ${audioTitle}`
            : `Putar musik latar ${audioTitle}`
        }
        className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#D6B05C] bg-[#24160E]/92 text-[#D6B05C] shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className={`h-7 w-7 ${isPlaying ? "disc-spinning" : ""}`}
        >
          <circle
            cx="18"
            cy="18"
            r="15"
            stroke="#D6B05C"
            strokeWidth="1.6"
          />
          <circle
            cx="18"
            cy="18"
            r="10"
            stroke="#D6B05C"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx="18" cy="18" r="3.5" fill="#D6B05C" />
        </svg>
      </button>
    </div>
  );
}
