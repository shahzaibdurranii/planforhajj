import type { ReactNode } from "react";

export function Urdu({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p dir="rtl" lang="ur" className={`urdu ${className}`}>
      {children}
    </p>
  );
}
