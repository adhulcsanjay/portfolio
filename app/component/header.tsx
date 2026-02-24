"use client";

import { useEffect, useState } from "react";
import MenuOverlay from "./MenuOverlay";
import DotToggle from "./DotToggle";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      setTime(formatted);
    };

    updateTime(); // run immediately
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="w-full py-6 text-white ">
      

      <div className="flex items-center justify-between">
        
        <div className="flex gap-20">
          <div className="flex">
            <h1 className="text-[1.5rem] tracking-widest font-semibold">
              ADHUL
            </h1>
            <h1 className="text-md tracking-widest font-thin">©</h1>
          </div>

          <div className="uppercase tracking-wider leading-tight">
            <p className="text-sm text-white/30">Kerala, India</p>
            <p>{time}</p>
          </div>

          <div className="hidden md:block uppercase text-sm tracking-wide">
            adhulcsanjay46@gmail.com
          </div>
        </div>

        <div className="flex items-center gap-20">
          <button className="px-8 py-4 border border-white/40 rounded-full text-sm tracking-wide hover:bg-white hover:text-black transition-all duration-300">
            CONTACT NOW
          </button>

          
          <MenuOverlay isOpen={open} onClose={() => setOpen(false)} />
          <DotToggle open={open} toggle={() => setOpen(!open)} />
        </div>
      </div>

      <div className="mt-6 h-[1px] bg-white/20"></div>
    </header>
  );
}