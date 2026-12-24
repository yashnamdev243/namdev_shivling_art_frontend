import { useEffect, useRef, useState } from "react";
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

const PREF_KEY = "nds_music_enabled";

export default function BackgroundMusic() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.2;

    // Respect the visitor's explicit audio preference and browser autoplay rules.
    let savedPref = null;
    try {
      savedPref = localStorage.getItem(PREF_KEY);
    } catch {
      savedPref = null;
    }

    if (savedPref === "false") {
      return () => {
        audio.pause();
      };
    }

    let mounted = true;
    const events = ["pointerdown", "keydown"];

    const removeListeners = () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleFirstInteraction, true);
      });
    };

    const tryPlay = async () => {
      if (!mounted) return;
      try {
        audio.muted = false;
        await audio.play();
        if (mounted) removeListeners();
      } catch {
        // Autoplay blocked or aborted; wait for explicit click or first interaction.
      }
    };

    function handleFirstInteraction(event) {
      if (event.target?.closest?.("[data-music-control]")) {
        removeListeners();
        return;
      }
      // Only start after user has previously opted in (never surprise first-time mobile visitors on tap).
      if (savedPref === "true") {
        tryPlay();
      } else {
        removeListeners();
      }
    }

    events.forEach((event) => {
      document.addEventListener(event, handleFirstInteraction, true);
    });

    return () => {
      mounted = false;
      removeListeners();
      audio.pause();
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        audio.muted = false;
        await audio.play();
        try {
          localStorage.setItem(PREF_KEY, "true");
        } catch {
          // ignore storage errors
        }
      } catch (error) {
        console.warn("Unable to play music:", error);
      }
    } else {
      audio.pause();
      try {
        localStorage.setItem(PREF_KEY, "false");
      } catch {
        // ignore storage errors
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/shiv-dhun.mp3"
        loop
        preload="none"
        onPlaying={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
      />

      <div
        data-music-control
        className="pointer-events-none fixed inset-x-3 z-[60] flex flex-col items-start gap-3 sm:left-5 sm:right-auto lg:left-6"
        style={{
          bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
        }}
      >
        <button
          type="button"
          data-music-toggle
          onClick={toggleMusic}
          aria-label={
            isPlaying ? "Pause Shiv Dhun music" : "Play Shiv Dhun music"
          }
          aria-pressed={isPlaying}
          title={isPlaying ? "Pause music" : "Play music"}
          className="pointer-events-auto group inline-flex items-center gap-2.5 rounded-full border border-[#D4AF6A]/40 bg-[#1C1A17]/95 p-1.5 text-[#D4AF6A] shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-[#D4AF6A] hover:bg-[#30271B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4AF6A] sm:pr-4"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4AF6A]/10 transition group-hover:bg-[#D4AF6A]/20 sm:h-11 sm:w-11">
            {isPlaying ? (
              <FaVolumeUp className="text-base" aria-hidden="true" />
            ) : (
              <FaVolumeMute className="text-base" aria-hidden="true" />
            )}
          </span>

          <span className="hidden min-w-0 text-left sm:block">
            <span className="block text-xs font-semibold text-[#F2E3C8]">
              Shiv Dhun
            </span>
            <span className="mt-0.5 block text-[10px] text-[#D4AF6A]">
              {isPlaying ? "Now playing" : "Tap to play"}
            </span>
          </span>

          {isPlaying && (
            <span
              aria-hidden="true"
              className="ml-1 hidden h-5 items-center gap-[3px] sm:flex"
            >
              {[10, 18, 13, 20].map((height, index) => (
                <span
                  key={index}
                  className="w-[3px] rounded-full bg-[#D4AF6A] motion-safe:animate-pulse"
                  style={{
                    height: `${height}px`,
                    animationDelay: `${index * 150}ms`,
                  }}
                />
              ))}
            </span>
          )}
        </button>
      </div>
    </>
  );
}
