import type { ReactNode } from "react";

export function Arabic({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p dir="rtl" lang="ar" className={`font-serif leading-[2] ${className}`}>
      {children}
    </p>
  );
}