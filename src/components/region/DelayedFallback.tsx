"use client";

import { type ReactNode, useEffect, useState } from "react";
import { FormStatus } from "../ui/track-lite";

export function DelayedFallback({ children }: { children?: ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return show && (children ?? <FormStatus>Loading…</FormStatus>);
}