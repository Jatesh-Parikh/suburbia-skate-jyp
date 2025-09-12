"use client";

import { ReactNode, useEffect, useRef } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  duration?: number;
};

export function SlideIn({ children, delay = 0, duration = 0.6 }: Props) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {}, []);
}
