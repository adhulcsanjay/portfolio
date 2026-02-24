"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type Position = {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
};

type TechItem = {
  label: string;
  description: string;
  images: string[];
  positions: Position[]; // 🔥 NEW
};

const techStack: TechItem[] = [
  {
    label: "Next Js",
    description: "Server Side Rendering",
    images: [  "/projects/rsc.png" ,"/projects/tmch.png","/projects/academy.png","/projects/dyfi.png", ],
    positions: [
      { top: 60, left: 80 },
      { bottom: 90, left: 100 },
      { top: 140, right: 100 },
      { bottom: 60, right: 100 },
    ],
  },
  {
    label: "UI/UX",
    description: "Design and Develop",
    images: ["/projects/tarang.png", "/projects/turf.png", "/projects/cineloom.png", "/projects/ylf.png"],
    
     positions: [
      { top: 150, left: 120 },
      { bottom: 60, left: 300 },
      { top: 80, right: 180 },
      { bottom: 40, right: 120 },
    ],
  },
  {
    label: "JavaScript",
    description: "Interactive Website",
    images: ["/projects/nextgen.png", "/projects/js2.png", "/projects/classic.png", "/projects/js1.png"],
    positions: [
      { top: 50, left: 150 },
      { bottom: 120, left: 60 },
      { top: 100, right: 40 },
      { bottom: 50, right: 200 },
    ],
  },
  {
    label: "React Js",
    description: "Client Side Action",
    images: ["/projects/walkingtrees.png", "/projects/solution.png", "/projects/asset.jpg", "/projects/classic.png"],
     positions: [
      { top: 60, left: 200 },
      { bottom: 30, left: 100 },
      { top: 60, right: 150 },
      { bottom: 60, right: 60 },
    ],
  },
];

export default function FloatingTechShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    for (let i = 0; i < 4; i++) {
      const img = document.createElement("img");

      img.style.position = "absolute";
      img.style.width = "250px";
      img.style.height = "180px";
      img.style.objectFit = "cover"; // VERY IMPORTANT
      img.style.borderRadius = "20px";
      img.style.pointerEvents = "none";
      img.style.opacity = "0";

      containerRef.current.appendChild(img);
      imagesRef.current.push(img);
    }

    scatterImages(0, true);
  }, []);

  const scatterImages = (techIndex: number, firstLoad = false) => {
  const tech = techStack[techIndex];

  imagesRef.current.forEach((img, i) => {
    img.src = tech.images[i];

    const position = tech.positions[i];

    // Build animation target object
    const animationProps: any = {
      opacity: 1,
      rotate: gsap.utils.random(-15, 15),
      duration: firstLoad ? 1.4 : 0.8,
      ease: "power3.inOut",
    };

    // Add only defined position values
    if (position.top !== undefined) animationProps.top = position.top;
    if (position.bottom !== undefined) animationProps.bottom = position.bottom;
    if (position.left !== undefined) animationProps.left = position.left;
    if (position.right !== undefined) animationProps.right = position.right;

    gsap.to(img, animationProps);
  });
};

  const handleHover = (index: number) => {
    if (index === activeIndex) return;

    setActiveIndex(index);
    scatterImages(index);
  };

  return (
    <>
    <div
      ref={containerRef}
      className="relative w-full h-screen text-white flex flex-col justify-center items-center overflow-hidden"
    >
      {techStack.map((tech, index) => {
        const isEven = index % 2 === 0;

        return (
          <div
            key={index}
            onMouseEnter={() => handleHover(index)}
            className="flex gap-4 cursor-pointer z-20 items-start"
          >
            {!isEven && (
             <p className={`${activeIndex === index ? "text-white" : "text-[#6b6b6b]"
              }text-md w-[120px] text-left leading-[1.2rem] mt-6`}>
                {tech.description}
              </p>
            )}

            <h1
              className={`text-9xl font-bold tracking-tight uppercase transition ${
                activeIndex === index ? "text-white" : "text-[#6b6b6b]"
              }`}
            >
              {tech.label}
            </h1>

            {isEven && (
              <p className={`${activeIndex === index ? "text-white" : "text-[#6b6b6b]"
              }text-md w-[120px] text-left leading-[1.2rem] mt-6`}>
                {tech.description}
              </p>
            )}
          </div>
        );
      })}
    </div>
    <div className="flex justify-center">
       <button className=" my-4 px-8 py-4 border border-white/40 rounded-full text-sm tracking-wide hover:bg-white hover:text-black transition-all duration-300">
            DOWNLOAD RESUME
          </button>
    </div>
     
          </>
  );
}