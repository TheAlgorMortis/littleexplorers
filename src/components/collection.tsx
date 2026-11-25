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
 * Renders a selectable collection of "books" (sections).
 *
 * - Desktop/wide: renders a button for each section.
 * - Mobile/narrow: renders previous/current/next controls (with looping).
 *   The mobile selector is shown both above and below the content.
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
