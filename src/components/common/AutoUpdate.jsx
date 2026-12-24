import { useEffect, useState } from "react";
import { FaSyncAlt } from "react-icons/fa";

// Check periodically without hammering the server.
const CHECK_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes
const MIN_CHECK_GAP_MS = 15 * 1000; // debounce rapid focus/visibility events

function hasUnsavedWork() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  // Active file/media upload tracked by useMediaUpload.
  if ((window.__ACTIVE_UPLOADS__ || 0) > 0) return true;

  // Never auto-reload admin screens or auth/contact workflows mid-session.
  const path = window.location.pathname;
  if (
    path.startsWith("/admin") ||
    path === "/contact" ||
    path === "/login" ||
    path === "/register" ||
    path === "/admin-login"
  ) {
    return true;
  }

  // Protect focused form controls and open modals/drawers.
  const activeTag = document.activeElement?.tagName;
  if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") {
    return true;
  }
  if (document.querySelector(".ant-modal-wrap:not([style*='display: none'])")) {
    return true;
  }

  return false;
}

function reloadOnceForVersion(version) {
  const reloadKey = `nds-app-updated-${version}`;
  try {
    if (sessionStorage.getItem(reloadKey)) {
      return false;
    }
    sessionStorage.setItem(reloadKey, String(Date.now()));
  } catch {
    // Storage unavailable — fall back to showing the manual update button.
    return false;
  }
  window.location.reload();
  return true;
}

export default function AutoUpdate() {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [pendingVersion, setPendingVersion] = useState(null);

  useEffect(() => {
    if (!import.meta.env.PROD) return undefined;

    let mounted = true;
    let checking = false;
    let lastCheckedAt = 0;

    const checkVersion = async (force = false) => {
      if (!mounted || checking || document.visibilityState === "hidden") return;

      const now = Date.now();
      if (!force && now - lastCheckedAt < MIN_CHECK_GAP_MS) return;

      checking = true;
      lastCheckedAt = now;

      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}version.json?t=${now}`,
          {
            cache: "no-store",
            headers: { "Cache-Control": "no-cache" },
          },
        );
        if (!response.ok) return;

        const data = await response.json();
        if (!mounted || !data?.version) return;

        if (data.version === __APP_VERSION__) {
          setUpdateAvailable(false);
          setPendingVersion(null);
          return;
        }

        if (!hasUnsavedWork() && reloadOnceForVersion(data.version)) {
          return;
        }

        setPendingVersion(data.version);
        setUpdateAvailable(true);
      } catch {
        // Ignore transient offline or network failures.
      } finally {
        checking = false;
      }
    };

    // Recover gracefully when Vite encounters a stale dynamic chunk after deploy.
    const handlePreloadError = (event) => {
      event.preventDefault();
      if (!reloadOnceForVersion("preload-error")) {
        setUpdateAvailable(true);
      }
    };

    checkVersion(true);

    const interval = setInterval(() => checkVersion(true), CHECK_INTERVAL_MS);
    const onFocus = () => checkVersion(false);
    const onVisibility = () => {
      if (document.visibilityState === "visible") checkVersion(false);
    };

    window.addEventListener("focus", onFocus);
    window.addEventListener("vite:preloadError", handlePreloadError);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      mounted = false;
      clearInterval(interval);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("vite:preloadError", handlePreloadError);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  if (!updateAvailable) return null;

  const handleUpdateClick = () => {
    if (pendingVersion) {
      try {
        sessionStorage.setItem(`nds-app-updated-${pendingVersion}`, String(Date.now()));
      } catch {
        // ignore
      }
    }
    window.location.reload();
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 right-4 z-[100] flex items-center gap-3 rounded-xl border border-[#D4AF6A]/30 bg-[#1C1A17] p-3 text-[#F2E3C8] shadow-2xl sm:bottom-24 sm:left-6 sm:right-auto sm:max-w-[360px]"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4AF6A]/10 text-[#D4AF6A]">
        <FaSyncAlt aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">New update available</p>
        <p className="mt-0.5 text-xs text-[#C6B9A7]">
          A newer version is ready. Save your work and update.
        </p>
      </div>

      <button
        type="button"
        onClick={handleUpdateClick}
        className="shrink-0 rounded-lg bg-[#D4AF6A] px-3 py-2 text-xs font-semibold text-[#1C1A17] transition hover:bg-[#E6C58C]"
      >
        Update
      </button>
    </div>
  );
}
