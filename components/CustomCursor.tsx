"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Only show on non-touch devices
    if (typeof window === "undefined") return;
    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (isTouch) return;

    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;
    let animationId: number;

    const moveDot = (e: MouseEvent) => {
      dotX = e.clientX;
      dotY = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      ringX = lerp(ringX, dotX, 0.12);
      ringY = lerp(ringY, dotY, 0.12);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
      }

      animationId = requestAnimationFrame(animate);
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);

    const onHoverStart = () => setIsHovering(true);
    const onHoverEnd = () => setIsHovering(false);

    window.addEventListener("mousemove", moveDot);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseleave", onMouseLeave);

    // Track hovering over interactive elements
    const interactiveSelector = "a, button, [role='button'], input, textarea, select, label";
    const addHoverListeners = () => {
      const elements = document.querySelectorAll<HTMLElement>(interactiveSelector);
      elements.forEach((el) => {
        el.addEventListener("mouseenter", onHoverStart);
        el.addEventListener("mouseleave", onHoverEnd);
      });
    };

    addHoverListeners();
    animationId = requestAnimationFrame(animate);

    // Re-run on DOM changes (for dynamic content)
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveDot);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, [isVisible]);

  return (
    <>
      {/* Small gold dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none will-change-transform"
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: "#c9a84c",
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.2s, width 0.15s, height 0.15s",
          boxShadow: "0 0 8px rgba(201,168,76,0.6)",
        }}
      />

      {/* Larger ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none will-change-transform"
        style={{
          width: isHovering ? 50 : 36,
          height: isHovering ? 50 : 36,
          borderRadius: "50%",
          border: "1.5px solid #c9a84c",
          opacity: isVisible ? (isHovering ? 0.9 : 0.5) : 0,
          transition:
            "opacity 0.2s, width 0.25s cubic-bezier(0.22,1,0.36,1), height 0.25s cubic-bezier(0.22,1,0.36,1)",
          marginLeft: isHovering ? -7 : 0,
          marginTop: isHovering ? -7 : 0,
        }}
      />
    </>
  );
}
