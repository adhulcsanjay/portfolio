"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HeroImage() {
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {

      // 🔁 Badge rotation
      gsap.to(badgeRef.current, {
        rotate: 360,
        duration: 25,
        repeat: -1,
        ease: "linear",
      });

      // 🔍 Image zoom-out on scroll
      gsap.fromTo(
        imageRef.current,
        { scale: 1.5 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[150vh] my-32"
    >

      {/* 🔵 Rotating Badge */}
     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] z-20 pointer-events-none">
        <div
          ref={badgeRef}
          className="absolute inset-0 rounded-full border-[6px] border-white flex items-center justify-center bg-gradient-to-b from-[#9b6b50] to-transparent"
        >
          <svg viewBox="0 0 300 300" className="absolute w-full h-full">
            <defs>
              <path
                id="circlePath"
                d="
                  M 150,150
                  m -120,0
                  a 120,120 0 1,1 240,0
                  a 120,120 0 1,1 -240,0
                "
              />
            </defs>

            <text
              fill="white"
              fontSize="20"
              fontWeight="700"
              letterSpacing="6"
            >
              <textPath href="#circlePath">
                ADHUL C SANJAY    ✦✦    FRONTEND DEVELOPER    ✦✦
              </textPath>
            </text>
          </svg>
        </div>

        {/* Inner Circle */}
        <div className="absolute inset-[50px] rounded-full border-[4px] border-white flex items-center justify-center bg-gradient-to-b from-transparent to-[#9b6b50]">
          <Image
            src="/icon-home.png"
            alt="logo"
            width={120}
            height={120}
            className="animate-slow-spin"
          />
        </div>
      </div>

      {/* 🖼 Sticky Image */}
      <div className="sticky top-0 h-screen overflow-hidden rounded-[2rem]">
        <div ref={imageRef} className="relative w-full h-full">
          <Image
            src="/image-section.webp"
            alt="Hero"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}