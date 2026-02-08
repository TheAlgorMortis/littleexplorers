import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaChildReaching } from "react-icons/fa6";

/**
 * A type for Book contents
 */
export type BookContentsType = {
  name: string;
  url: string;
  content: React.ReactNode;
};

/**
 * Props for book content
 */
type Props = {
  base: string;
  contents: BookContentsType[];
};

export default function Collection({ base, contents }: Props) {
  const navigate = useNavigate();
  const { bookUrl } = useParams<{ bookUrl?: string }>();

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

  return (
    <div>
      <h3 className="sectionHeading">
        <FaChildReaching />
        {current.name}
      </h3>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {contents.map((c) => (
          <button
            key={c.url}
            type="button"
            onClick={() => navigate(`/${base}/${c.url}`)}
            aria-current={current.url === c.url ? "page" : undefined}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 18 }}>
        <div>{current.content}</div>
      </div>
    </div>
  );
}
