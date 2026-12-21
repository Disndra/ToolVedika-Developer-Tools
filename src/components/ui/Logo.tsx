import React from "react";

interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function Logo({
  size = 44,
  showWordmark = true,
  className = "",
}: LogoProps) {
  if (!showWordmark) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/favicon.ico"
        alt="ToolVedika"
        width={size}
        height={size}
        className={`shrink-0 rounded-lg object-contain ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex max-w-full items-center gap-2 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/toolvedika-logo.png"
        alt="ToolVedika"
        width={212}
        height={44}
        className="block h-8 w-auto max-w-[155px] object-contain sm:h-10 sm:max-w-none dark:hidden"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/toolvedika-logo-dark.png"
        alt="ToolVedika"
        width={212}
        height={44}
        className="hidden h-8 w-auto max-w-[155px] object-contain sm:h-10 sm:max-w-none dark:block"
      />
      <span className="hidden rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold tracking-wide text-blue-700 ring-1 ring-blue-200/80 sm:inline-block dark:bg-blue-950/70 dark:text-blue-300 dark:ring-blue-800/80">
        DEV
      </span>
    </span>
  );
}
