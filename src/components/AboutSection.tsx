import React from "react";
import { WordsPullUpMultiStyle } from "./WordsPullUpMultiStyle";
import { AnimatedTextReveal } from "./AnimatedTextReveal";

export function AboutSection() {
  const segments = [
    { text: "Men Ali Nosirovman, ", className: "font-normal font-sans" },
    { text: "mustaqil o'rgangan rejissyorman. ", className: "serif-italic text-4xl sm:text-5xl my-2 block" },
    { text: "Men rang tahriri, vizual effektlar va sujet dizayni bo'yicha mahoratga egaman.", className: "font-normal opacity-80" },
  ];

  const revealText = "So'nggi yetti yil davomida men Berlindagi kino va seriallar yaratuvchi Parallax prodyuserlik uyi hamda Parijdagi Noir Studio bilan hamkorlikda faoliyat olib bordim.";

  return (
    <div 
      className="bg-[#101010] rounded-[1.5rem] md:rounded-[2rem] p-8 sm:p-10 flex flex-col justify-center relative overflow-hidden border border-white/5 h-full min-h-[420px]"
      id="about-card"
    >
      {/* Subtle glow effect for depth */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-[#DEDBC8]/3 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-[#DEDBC8]/3 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Label */}
      <div 
        className="text-[#DEDBC8] text-[10px] uppercase tracking-widest mb-6 block select-none text-left font-mono"
        id="about-visual-arts-label"
      >
        Vizual san'at
      </div>

      {/* Main Heading styled word-by-word with split segments */}
      <h2 className="mb-6 text-left">
        <WordsPullUpMultiStyle
          segments={segments}
          className="text-2xl sm:text-3xl md:text-4xl text-left leading-[1.0] font-light text-[#E1E0CC] justify-start flex-wrap gap-x-2"
        />
      </h2>

      {/* Scroll-Linked Character Opacity Reveal */}
      <div className="mt-4 text-left border-t border-white/5 pt-6">
        <AnimatedTextReveal
          text={revealText}
          className="text-[#DEDBC8]/40 text-xs sm:text-sm font-light leading-relaxed text-left"
        />
      </div>
    </div>
  );
}
