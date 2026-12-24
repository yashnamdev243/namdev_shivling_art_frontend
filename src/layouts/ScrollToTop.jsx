import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Scrolls to top on PUSH/REPLACE route changes while letting the browser
// restore scroll position when navigating back/forward (POP).
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "POP") return;
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname, navigationType]);

  return null;
}
