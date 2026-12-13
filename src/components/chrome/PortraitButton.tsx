"use client";

import { dispatchOpenCmdK } from "@/lib/keyboard";
import type { ReactNode } from "react";

type Props = {
  className?: string;
  ariaLabel: string;
  children: ReactNode;
};

export function PortraitButton({ className, ariaLabel, children }: Props) {
  return (
    <button type="button" className={className} onClick={dispatchOpenCmdK} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
