"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Props {
  open: boolean;
  toggle: () => void;
}

export default function DotToggle({ open, toggle }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    if (open) {
      gsap.to(dotsRef.current[0], { x: 8, y: 8, duration: 0.3 });
      gsap.to(dotsRef.current[1], { x: -8, y: 8, duration: 0.3 });
      gsap.to(dotsRef.current[2], { x: 8, y: -8, duration: 0.3 });
      gsap.to(dotsRef.current[3], { x: -8, y: -8, duration: 0.3 });

      gsap.to(containerRef.current, {
        rotation: 45,
        duration: 0.4,
        ease: "power2.out",
      });
    } else {
      gsap.to(dotsRef.current, {
        x: 0,
        y: 0,
        duration: 0.3,
      });

      gsap.to(containerRef.current, {
        rotation: 0,
        duration: 0.4,
        ease: "power2.out",
      });
    }
  }, [open]);

  return (
    <div
      ref={containerRef}
      onClick={toggle}
      className="relative w-6 h-6 cursor-pointer"
    >
      {[0, 1, 2, 3].map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            if (el) dotsRef.current[i] = el;
          }}
          className="absolute w-2 h-2 bg-white rounded-full"
          style={{
            top: i < 2 ? 0 : "auto",
            bottom: i >= 2 ? 0 : "auto",
            left: i % 2 === 0 ? 0 : "auto",
            right: i % 2 === 1 ? 0 : "auto",
          }}
        />
      ))}
    </div>
  );
}