// Book.tsx
import React from "react";
import "./book.css";

type BookProps = {
  left: React.ReactNode;
  right: React.ReactNode;
  className?: string;
};

export default function Book({ left, right, className = "" }: BookProps) {
  return (
    <div className={`book ${className}`.trim()}>
      <section className="book__page book__page--left">
        <div className="book__pageInner">{left}</div>
      </section>

      <div className="book__spine" aria-hidden="true" />

      <section className="book__page book__page--right">
        <div className="book__pageInner">{right}</div>
      </section>
    </div>
  );
}
