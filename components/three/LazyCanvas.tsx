"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Mounts a WebGL canvas only when its container nears the viewport and pauses
 * the render loop while it is off-screen — so several 3D scenes can live on
 * one page without draining the GPU.
 */
export function LazyCanvas({
  children, className = "", fallback = null, rootMargin = "250px", ...props
}: Omit<CanvasProps, "children"> & { children: ReactNode; className?: string; fallback?: ReactNode; rootMargin?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    if (!hasWebGL()) {
      setSupported(false);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setMounted(true);
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={className}>
      {!supported
        ? fallback
        : mounted && (
            <Canvas
              frameloop={visible ? "always" : "never"}
              dpr={[1, 1.75]}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              style={{ pointerEvents: "none" }}
              {...props}
            >
              {children}
            </Canvas>
          )}
    </div>
  );
}
