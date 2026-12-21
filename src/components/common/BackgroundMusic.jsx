// import { useEffect, useRef, useState } from "react";
// import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

// export default function BackgroundMusic() {
//   const audioRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);

//   // useEffect(() => {
//   //   const audio = audioRef.current;

//   //   if (!audio) return;

//   //   audio.volume = 0.2;

//   //   const removeListeners = () => {
//   //     document.removeEventListener("click", handleInteraction, true);
//   //     document.removeEventListener("keydown", handleInteraction, true);
//   //   };

//   //   const playMusic = () => {
//   //     audio
//   //       .play()
//   //       .then(removeListeners)
//   //       .catch(() => {
//   //         // Browser has blocked autoplay.
//   //       });
//   //   };

//   //   function handleInteraction(event) {
//   //     if (event.target?.closest?.("[data-music-toggle]")) {
//   //       removeListeners();
//   //       return;
//   //     }

//   //     playMusic();
//   //   }

//   //   // Fallback for browsers that block autoplay
//   //   document.addEventListener("click", handleInteraction, true);
//   //   document.addEventListener("keydown", handleInteraction, true);

//   //   // Attempt autoplay on website load
//   //   playMusic();

//   //   return () => {
//   //     removeListeners();
//   //     audio.pause();
//   //   };
//   // }, []);

//   useEffect(() => {
//     const audio = audioRef.current;
//     if (!audio) return;

//     audio.volume = 0.2;

//     const events = ["pointerdown", "pointerup", "click", "keydown"];

//     const removeListeners = () => {
//       events.forEach((event) => {
//         document.removeEventListener(event, handleInteraction, true);
//       });
//     };

//     const playMusic = () => {
//       if (!audio.paused) {
//         removeListeners();
//         return;
//       }

//       audio
//         .play()
//         .then(removeListeners)
//         .catch(() => {
//           // Waiting for browser user interaction
//         });
//     };

//     function handleInteraction(event) {
//       if (event.target?.closest?.("[data-music-toggle]")) {
//         removeListeners();
//         return;
//       }

//       playMusic();
//     }

//     events.forEach((event) => {
//       document.addEventListener(event, handleInteraction, true);
//     });

//     // Try playing immediately on page load
//     playMusic();

//     return () => {
//       removeListeners();
//       audio.pause();
//     };
//   }, []);
//   const toggleMusic = async () => {
//     const audio = audioRef.current;

//     if (!audio) return;

//     if (audio.paused) {
//       try {
//         await audio.play();
//       } catch (error) {
//         console.warn("Unable to play background music", error);
//       }
//     } else {
//       audio.pause();
//     }
//   };

//   return (
//     <>
//       <audio
//         ref={audioRef}
//         src="/audio/shiv-dhun.mp3"
//         loop
//         preload="none"
//         onPlay={() => setIsPlaying(true)}
//         onPause={() => setIsPlaying(false)}
//       />

//       <button
//         type="button"
//         data-music-toggle
//         onClick={toggleMusic}
//         aria-label={isPlaying ? "Pause music" : "Play music"}
//         title={isPlaying ? "Pause music" : "Play music"}
//         className="
//            fixed bottom-5 left-4 z-[60]
//   flex h-10 w-10 items-center justify-center
//   rounded-full border border-[#D4AF6A]/40
//   bg-[#1C1A17] text-[#D4AF6A]
//   shadow-lg backdrop-blur-md
//   transition-all duration-300
//   hover:scale-105 hover:bg-[#30271B]
//   sm:bottom-6 sm:left-6 sm:h-12 sm:w-12
//         "
//       >
//         {isPlaying ? (
//           <FaVolumeUp className="text-lg" />
//         ) : (
//           <FaVolumeMute className="text-lg" />
//         )}
//       </button>
//     </>
//   );
// }

import { useEffect, useRef, useState } from "react";
import {
  FaVolumeUp,
  FaVolumeMute,
  FaOm,
  FaTimes,
  FaPlay,
} from "react-icons/fa";

export default function BackgroundMusic() {
  const audioRef = useRef(null);
  const stopAutoplayRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.2;

    let mounted = true;
    let allowAutoplay = true;

    const events = ["pointerdown", "pointerup", "click", "keydown"];

    const removeListeners = () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleInteraction, true);
      });
    };

    const stopAutoplay = () => {
      allowAutoplay = false;
      removeListeners();
    };

    stopAutoplayRef.current = stopAutoplay;

    const playMusic = async () => {
      if (!mounted || !allowAutoplay) return;

      try {
        audio.muted = false;
        await audio.play();

        if (!mounted || !allowAutoplay) return;

        setShowWelcome(false);
        removeListeners();
      } catch (error) {
        if (!mounted || !allowAutoplay) return;

        if (error.name === "NotAllowedError") {
          setShowWelcome(true);
        } else if (error.name !== "AbortError") {
          console.warn("Background music error:", error);
        }
      }
    };

    function handleInteraction(event) {
      // Ignore clicks inside the music controls.
      if (event.target?.closest?.("[data-music-control]")) {
        return;
      }

      if (event.type === "pointerdown" && event.pointerType !== "mouse") {
        return;
      }

      playMusic();
    }

    events.forEach((event) => {
      document.addEventListener(event, handleInteraction, true);
    });

    // Attempt autoplay immediately.
    playMusic();

    return () => {
      mounted = false;
      stopAutoplay();
      stopAutoplayRef.current = null;
      audio.pause();
    };
  }, []);

  const playMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    stopAutoplayRef.current?.();

    try {
      audio.muted = false;
      await audio.play();

      setShowWelcome(false);
    } catch (error) {
      console.warn("Unable to play music:", error);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    stopAutoplayRef.current?.();

    if (audio.paused) {
      await playMusic();
    } else {
      audio.pause();
    }
  };

  const closeWelcome = () => {
    stopAutoplayRef.current?.();
    audioRef.current?.pause();
    setShowWelcome(false);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/shiv-dhun.mp3"
        loop
        preload="metadata"
        onPlaying={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
      />

      <div
        data-music-control
        className="
          pointer-events-none fixed inset-x-3 z-[60]
          flex flex-col items-start gap-3
          sm:left-5 sm:right-auto
          lg:left-6
        "
        style={{
          bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
        }}
      >
        {/* Welcome Card */}
        {/* {showWelcome && (
          <section
            aria-label="Welcome music"
            className="
              pointer-events-auto relative
              w-full max-w-[320px]
              overflow-hidden rounded-2xl
              border border-[#D4AF6A]/30
              bg-[#1C1A17]
              p-4 text-[#F2E3C8]
              shadow-2xl
              sm:w-[320px] sm:p-5
            "
          >
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-16 -top-16
                h-40 w-40 rounded-full
                bg-[#D4AF6A]/10 blur-3xl
              "
            />

            <button
              type="button"
              onClick={closeWelcome}
              aria-label="Close music welcome"
              className="
                absolute right-3 top-3
                flex h-8 w-8 items-center justify-center
                rounded-full bg-white/5
                text-[#D4AF6A]
                transition hover:bg-white/10
              "
            >
              <FaTimes className="text-xs" />
            </button>
            <div
              className="
                mb-3 flex h-12 w-12
                items-center justify-center
                rounded-full border
                border-[#D4AF6A]/30
                bg-[#D4AF6A]/10 text-[#D4AF6A]
              "
            >
              <FaOm className="text-xl" />
            </div>

            <h3
              className="
                text-xl font-bold
                text-[#D4AF6A] sm:text-2xl
              "
            >
              हर हर महादेव
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-[#C6B9A7] sm:text-sm">
              Experience the divine essence of Lord Shiva
              with peaceful Shiv Dhun.
            </p>

            <button
              type="button"
              onClick={playMusic}
              className="
                mt-4 flex w-full min-h-11
                items-center justify-center gap-2
                rounded-xl bg-[#D4AF6A]
                px-4 py-3
                text-sm font-semibold text-[#1C1A17]
                transition hover:bg-[#E6C58C]
                active:scale-[0.98]
              "
            >
              <FaPlay className="text-xs" />

              Play Shiv Dhun
            </button>

            <button
              type="button"
              onClick={closeWelcome}
              className="
                mt-2 w-full min-h-9 rounded-lg py-2
                text-xs text-[#C6B9A7]
                transition hover:text-white
              "
            >
              Continue without music
            </button>
          </section>
        )} */}

        {/* Floating Music Player */}
        <button
          type="button"
          data-music-toggle
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          title={isPlaying ? "Pause music" : "Play music"}
          className="
            pointer-events-auto group
            inline-flex items-center gap-2.5
            rounded-full border border-[#D4AF6A]/40
            bg-[#1C1A17]/95
            p-1.5 text-[#D4AF6A]
            shadow-xl backdrop-blur-xl
            transition-all duration-300
            hover:border-[#D4AF6A]
            hover:bg-[#30271B]
            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-[#D4AF6A]
            sm:pr-4
          "
        >
          {/* Volume Icon */}
          <span
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-full bg-[#D4AF6A]/10
              transition group-hover:bg-[#D4AF6A]/20
              sm:h-11 sm:w-11
            "
          >
            {isPlaying ? (
              <FaVolumeUp className="text-base" />
            ) : (
              <FaVolumeMute className="text-base" />
            )}
          </span>

          {/* Desktop / Tablet Details */}
          <span className="hidden min-w-0 text-left sm:block">
            <span className="block text-xs font-semibold text-[#F2E3C8]">
              Shiv Dhun
            </span>

            <span className="mt-0.5 block text-[10px] text-[#D4AF6A]">
              {isPlaying ? "Now playing" : "Tap to play"}
            </span>
          </span>

          {/* Animated Sound Waves */}
          {isPlaying && (
            <span
              aria-hidden="true"
              className="
                ml-1 hidden h-5
                items-center gap-[3px] sm:flex
              "
            >
              {[10, 18, 13, 20].map((height, index) => (
                <span
                  key={index}
                  className="
                    w-[3px] rounded-full
                    bg-[#D4AF6A]
                    motion-safe:animate-pulse
                  "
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
