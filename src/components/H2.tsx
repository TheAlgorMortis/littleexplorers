import type { ReactNode } from "react";

/**
 * Standardised h2 heading that places a relevant icon at the end of the title.
 *
 * Usage:
 * <H2 icon={<FaInfoCircle />}>My Title</H2>
 */
/**
 * Standardised h2 heading that places a relevant icon at the end of the title.
 */
export default function H2({
  children,
  icon,
}: {
  children: ReactNode;
  icon: ReactNode;
}) {
  return (
    <h2>
      {children} {icon}
    </h2>
  );
}
