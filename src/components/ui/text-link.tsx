import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { isPlainHref } from "@/lib/href";

export type TextLinkWeight = "regular" | "strong";

export type TextLinkTone = "light" | "ink";

export type TextLinkProps = {
  readonly href: string;
  readonly weight: TextLinkWeight;
  readonly tone?: TextLinkTone;
  readonly children: ReactNode;
};

const base = "inline-flex min-h-11 items-center underline underline-offset-4";

const weights = {
  regular: "font-medium",
  strong: "font-semibold",
} as const satisfies Record<TextLinkWeight, string>;

const tones = {
  light: "hover:text-ink-strong",
  ink: "text-surface hover:text-butter",
} as const satisfies Record<TextLinkTone, string>;

export const TextLink = ({
  href,
  weight,
  tone = "light",
  children,
}: TextLinkProps) =>
  isPlainHref(href) ? (
    <a href={href} className={cx(base, weights[weight], tones[tone])}>
      {children}
    </a>
  ) : (
    <Link
      href={href as Route}
      className={cx(base, weights[weight], tones[tone])}
    >
      {children}
    </Link>
  );
