import { useEffect, useRef, useState } from "react";
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

export default function BackgroundMusic() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.2;

    const removeListeners = () => {
      document.removeEventListener("click", handleInteraction, true);
      document.removeEventListener("keydown", handleInteraction, true);
    };

    const playMusic = () => {
      audio
        .play()
        .then(removeListeners)
        .catch(() => {
          // Browser has blocked autoplay.
        });
    };

    function handleInteraction(event) {
      if (event.target?.closest?.("[data-music-toggle]")) {
        removeListeners();
        return;
      }

      playMusic();
    }

    // Fallback for browsers that block autoplay
    document.addEventListener("click", handleInteraction, true);
    document.addEventListener("keydown", handleInteraction, true);

    // Attempt autoplay on website load
    playMusic();

    return () => {
      removeListeners();
      audio.pause();
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.warn("Unable to play background music", error);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/shiv-dhun.mp3"
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        type="button"
        data-music-toggle
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        title={isPlaying ? "Pause music" : "Play music"}
        className="
           fixed bottom-5 left-4 z-[60]
  flex h-10 w-10 items-center justify-center
  rounded-full border border-[#D4AF6A]/40
  bg-[#1C1A17] text-[#D4AF6A]
  shadow-lg backdrop-blur-md
  transition-all duration-300
  hover:scale-105 hover:bg-[#30271B]
  sm:bottom-6 sm:left-6 sm:h-12 sm:w-12
        "
      >
        {isPlaying ? (
          <FaVolumeUp className="text-lg" />
        ) : (
          <FaVolumeMute className="text-lg" />
        )}
      </button>
    </>
  );
}
