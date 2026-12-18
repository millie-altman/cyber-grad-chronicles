import type { ReactNode } from "react";

export default function BookingLink({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const href = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  if (!href) return null;

  return (
    <a href={href} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
