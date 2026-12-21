import { useEffect, useState } from "react";
import { FaSyncAlt } from "react-icons/fa";

const CHECK_INTERVAL = 30000;

// Pages where automatic refresh is safe.
const SAFE_PAGES = ["/", "/about", "/gallery"];

export default function AutoUpdate() {
  const [updateAvailable, setUpdateAvailable] = useState(false);

  useEffect(() => {
    // Do not run in Vite development mode.
    if (!import.meta.env.PROD) return;

    let mounted = true;
    let checking = false;
    let reloading = false;

    const checkVersion = async () => {
      if (
        !mounted ||
        checking ||
        reloading ||
        document.visibilityState === "hidden"
      ) {
        return;
      }

      checking = true;

      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}version.json?t=${Date.now()}`,
          {
            cache: "no-store",
          }
        );

        if (!response.ok) return;

        const data = await response.json();

        if (!mounted || !data?.version) return;

        if (data.version === __APP_VERSION__) {
          setUpdateAvailable(false);
          return;
        }

        const currentPath = window.location.pathname;

        // Prevent continuous reload loops.
        const reloadKey = `app-updated-${data.version}`;

        if (SAFE_PAGES.includes(currentPath)) {
          try {
            if (!sessionStorage.getItem(reloadKey)) {
              sessionStorage.setItem(reloadKey, "true");

              reloading = true;

              window.location.reload();
              return;
            }
          } catch {
            // Storage unavailable: show update button instead.
          }
        }

        // Protect forms and other active user workflows.
        setUpdateAvailable(true);
      } catch {
        // Ignore temporary internet/server issues.
      } finally {
        checking = false;
      }
    };

    // Check immediately.
    checkVersion();

    // Check every 30 seconds.
    const interval = setInterval(
      checkVersion,
      CHECK_INTERVAL
    );

    // Check when user returns to the website.
    window.addEventListener("focus", checkVersion);

    document.addEventListener(
      "visibilitychange",
      checkVersion
    );

    return () => {
      mounted = false;

      clearInterval(interval);

      window.removeEventListener("focus", checkVersion);

      document.removeEventListener(
        "visibilitychange",
        checkVersion
      );
    };
  }, []);

  if (!updateAvailable) return null;

  return (
    <div
      className="
        fixed bottom-20 left-4 right-4 z-[100]
        flex items-center gap-3
        rounded-xl border border-[#D4AF6A]/30
        bg-[#1C1A17] p-3
        text-[#F2E3C8] shadow-2xl
        sm:bottom-24 sm:left-6 sm:right-auto
        sm:max-w-[360px]
      "
    >
      <div className="
        flex h-10 w-10 shrink-0
        items-center justify-center rounded-full
        bg-[#D4AF6A]/10 text-[#D4AF6A]
      ">
        <FaSyncAlt />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">
          New update available
        </p>

        <p className="mt-1 text-xs text-[#C6B9A7]">
          A new version of the website is ready.
        </p>
      </div>

      <button
        type="button"
        onClick={() => window.location.reload()}
        className="
          shrink-0 rounded-lg bg-[#D4AF6A]
          px-3 py-2 text-xs font-semibold
          text-[#1C1A17]
          transition hover:bg-[#E6C58C]
        "
      >
        Update
      </button>
    </div>
  );
}