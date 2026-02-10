import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaChildReaching,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa6";
import "./collection.css";

/**
 * A type for Book contents.
 */
export type BookContentsType = {
  name: string;
  url: string;
  content: React.ReactNode;
};

/**
 * Props for {@link Collection}.
 */
type Props = {
  base: string;
  contents: BookContentsType[];
};

/**
 * Tracks whether a CSS media query currently matches.
 */
function useMediaQuery(query: string) {
  const [matches, setMatches] = React.useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(query).matches;
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const mql = window.matchMedia(query);

    // Initial sync
    setMatches(mql.matches);

    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);

    // TS-safe feature detection (prevents mql becoming `never` in the else branch)
    const add = (mql as any).addEventListener as
      | undefined
      | ((type: string, listener: (ev: any) => void) => void);
    const remove = (mql as any).removeEventListener as
      | undefined
      | ((type: string, listener: (ev: any) => void) => void);

    if (typeof add === "function" && typeof remove === "function") {
      add.call(mql, "change", handler);
      return () => remove.call(mql, "change", handler);
    }

    // Safari fallback (deprecated, but still exists on some older browsers)
    // eslint-disable-next-line deprecation/deprecation
    (mql as any).addListener(handler);
    // eslint-disable-next-line deprecation/deprecation
    return () => {
      // eslint-disable-next-line deprecation/deprecation
      (mql as any).removeListener(handler);
    };
  }, [query]);

  return matches;
}

/**
 * Scrolls *all* scrollable containers back to the top.
 *
 * Your app uses scrollable divs (e.g. `.body { overflow: auto; }` in App.css),
 * so `window.scrollTo(...)` alone is not enough.
 */
function scrollAllToTop() {
  // 1) Page/document scroll (if any)
  const rootScroller = document.scrollingElement as HTMLElement | null;
  if (rootScroller)
    rootScroller.scrollTo({ top: 0, left: 0, behavior: "smooth" });

  // 2) Any scrollable containers (overflow: auto/scroll)
  const elements = Array.from(document.querySelectorAll<HTMLElement>("*"));

  for (const el of elements) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    const overflowX = style.overflowX;

    const canScrollY =
      (overflowY === "auto" || overflowY === "scroll") &&
      el.scrollHeight > el.clientHeight;
    const canScrollX =
      (overflowX === "auto" || overflowX === "scroll") &&
      el.scrollWidth > el.clientWidth;

    if (!canScrollY && !canScrollX) continue;

    // Only reset if it actually moved (avoids pointless work).
    if (el.scrollTop !== 0 || el.scrollLeft !== 0) {
      el.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }
}

/**
 * Renders a selectable collection of "books" (sections).
 *
 * - Desktop/wide: renders a button for each section.
 * - Mobile/narrow: renders previous/current/next controls (with looping).
 *   The mobile selector is shown both above and below the content.
 *
 * Navigation always scrolls *all* scroll containers back to the top.
 */
export default function Collection({ base, contents }: Props) {
  const navigate = useNavigate();
  const { bookUrl } = useParams<{ bookUrl?: string }>();
  const isNarrow = useMediaQuery("(max-width: 1080px)");

  const selected = React.useMemo(() => {
    if (!bookUrl) return undefined;
    return contents.find((c) => c.url === bookUrl);
  }, [bookUrl, contents]);

  React.useEffect(() => {
    if (!contents.length) return;

    const firstPath = `/${base}/${contents[0].url}`;
    if (!bookUrl || !selected) {
      navigate(firstPath, { replace: true });
      scrollAllToTop();
    }
  }, [base, bookUrl, contents, navigate, selected]);

  if (!contents.length) return null;

  const current = selected ?? contents[0];
  const currentIndex = Math.max(
    0,
    contents.findIndex((c) => c.url === current.url),
  );

  const goToUrl = (url: string) => {
    navigate(`/${base}/${url}`);
    scrollAllToTop();
  };

  const goPrev = () => {
    const prevIndex = (currentIndex - 1 + contents.length) % contents.length;
    goToUrl(contents[prevIndex].url);
  };

  const goNext = () => {
    const nextIndex = (currentIndex + 1) % contents.length;
    goToUrl(contents[nextIndex].url);
  };

  const MobileSelector = (
    <div
      className="collectionMobileNav"
      role="navigation"
      aria-label="Section selector"
    >
      <button
        type="button"
        className="navButton collectionArrowButton"
        onClick={goPrev}
        aria-label="Previous section"
      >
        <FaChevronLeft />
      </button>

      <button
        type="button"
        className="navButton navSelectedBlue collectionCurrentButton"
        aria-current="page"
      >
        {current.name}
      </button>

      <button
        type="button"
        className="navButton collectionArrowButton"
        onClick={goNext}
        aria-label="Next section"
      >
        <FaChevronRight />
      </button>
    </div>
  );

  return (
    <div>
      <h3 className="sectionHeading">
        <FaChildReaching />
        {current.name}
      </h3>

      {isNarrow ? (
        <>
          {MobileSelector}

          <div style={{ marginTop: 18 }}>
            <div>{current.content}</div>
          </div>

          <div style={{ marginTop: 18 }}>{MobileSelector}</div>
        </>
      ) : (
        <>
          <div
            className="collectionDesktopNav"
            role="navigation"
            aria-label="Section selector"
          >
            <button
              type="button"
              className="navButton collectionArrowButton"
              onClick={goPrev}
              aria-label="Previous section"
            >
              <FaChevronLeft />
            </button>

            <div className="nav navFill">
              {contents.map((c) => {
                const isSelected = current.url === c.url;

                return (
                  <button
                    key={c.url}
                    type="button"
                    onClick={() => goToUrl(c.url)}
                    aria-current={isSelected ? "page" : undefined}
                    className={
                      isSelected ? "navButton navSelectedBlue" : "navButton"
                    }
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="navButton collectionArrowButton"
              onClick={goNext}
              aria-label="Next section"
            >
              <FaChevronRight />
            </button>
          </div>

          <div style={{ marginTop: 18 }}>
            <div>{current.content}</div>
          </div>
        </>
      )}
    </div>
  );
}
