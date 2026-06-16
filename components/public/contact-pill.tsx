import Link from "next/link";
import type { ReactNode } from "react";

export function ContactPillLink({
  href,
  children,
  target,
}: {
  href: string;
  children: ReactNode;
  target?: string;
}) {
  return (
    <Link
      href={href}
      target={target}
      rel={target === "_blank" ? "noreferrer" : undefined}
      className="contact-pill"
    >
      {children}
    </Link>
  );
}
