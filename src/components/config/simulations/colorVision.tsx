"use client";

import { useEffect } from "react";
import type { CvdKind } from "../types";

// Four SVG colour-matrix filters, applied to the page column only (research R8). The matrices
// are Machado et al. (2009) at full severity for the three dichromacies, and luminance weights
// for achromatopsia.
const MATRICES: Record<CvdKind, string> = {
  protan:
    "0.152286 1.052583 -0.204868 0 0  0.114503 0.786281 0.099216 0 0  -0.003882 -0.048116 1.051998 0 0  0 0 0 1 0",
  deutan:
    "0.367322 0.860646 -0.227968 0 0  0.280085 0.672501 0.047413 0 0  -0.011820 0.042940 0.968881 0 0  0 0 0 1 0",
  tritan:
    "1.255528 -0.076749 -0.178779 0 0  -0.078411 0.930809 0.147602 0 0  0.004733 0.691367 0.303900 0 0  0 0 0 1 0",
  mono: "0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0",
};

export function ColorVisionFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        {(Object.keys(MATRICES) as CvdKind[]).map((k) => (
          <filter key={k} id={`jg-cvd-${k}`} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values={MATRICES[k]} />
          </filter>
        ))}
      </defs>
    </svg>
  );
}

/** Applies the chosen filter to the page column while the simulation runs; stops leave no trace. */
export function useColorVision(active: boolean, kind: CvdKind): void {
  useEffect(() => {
    if (!active) return;
    const col = document.querySelector<HTMLElement>("[data-page-column]");
    if (!col) return;
    col.style.filter = `url(#jg-cvd-${kind})`;
    return () => {
      col.style.filter = "";
    };
  }, [active, kind]);
}
