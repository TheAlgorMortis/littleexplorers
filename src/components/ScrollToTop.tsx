import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scrolls the page to the top whenever the route changes.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    const container = document.querySelector(".body");
    if (container) {
      container.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname]);

  return null;
}
