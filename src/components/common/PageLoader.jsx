import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./PageLoader.css";

/**
 * Lightweight, non-blocking top progress bar shown briefly on pathname changes.
 * Never blocks rendering or covers content with a full-screen overlay, and
 * does not flash when only search/filter query params change.
 */
export default function PageLoader() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 260);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!visible) return null;

  return (
    <div className="route-progress-track" aria-hidden="true">
      <div className="route-progress-bar" />
    </div>
  );
}
