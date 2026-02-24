"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuOverlay({ isOpen, onClose }: Props) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuRef.current) return;

    if (isOpen) {
      gsap.to(menuRef.current, {
        y: 0,
        duration: 0.8,
        ease: "power4.out",
      });
    } else {
      gsap.to(menuRef.current, {
        y: "100%",
        duration: 0.6,
        ease: "power4.in",
      });
    }
  }, [isOpen]);

  return (
    <div
      ref={menuRef}
      className="fixed inset-0 bg-diamond-dark text-white z-50 translate-y-full"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-8 right-20 text-2xl  cursor-pointer"
      >
        ✕
      </button>

      {/* Menu Content */}
      <div className="h-full flex flex-col justify-center pl-24 text-[6rem] font-bold leading-none uppercase">
        <h1 className="hover:text-white/50 transition">Home</h1>
        <h1 className="text-white/40 hover:text-white transition">Services</h1>
        <h1 className="text-white/40 hover:text-white transition">Works</h1>
        <h1 className="text-white/40 hover:text-white transition">Blog</h1>
        <h1 className="text-white/40 hover:text-white transition">Contact</h1>
      </div>
    </div>
  );
}