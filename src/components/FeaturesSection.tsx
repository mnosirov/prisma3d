import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Check, ArrowRight } from "lucide-react";

export function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const cardsData = [
    {
      id: "card-1",
      type: "video",
      videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4",
      title: "01 / Kanva",
    },
    {
      id: "card-2",
      type: "content",
      number: "02",
      title: "Kadr ketmaketligi.",
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#DEDBC8" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
        </svg>
      ),
      checklist: [
        "Kadrlar ketma-ketligi",
        "Sahna sur'atining nazorati",
        "Yo'naltiruvchi tomonlar nisbati",
        "To'g'ridan-to'g'ri render eksporti",
      ],
    },
    {
      id: "card-3",
      type: "content",
      number: "03",
      title: "Taqriz.",
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#DEDBC8" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
        </svg>
      ),
      checklist: [
        "SI ohang tahlili",
        "Birgalikda sahna qaydlari",
        "Montaj tizimi uyg'unligi",
      ],
    },
    {
      id: "card-4",
      type: "content",
      number: "04",
      title: "Sokinlik olami.",
      icon: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#DEDBC8" strokeWidth="2">
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
        </svg>
      ),
      checklist: [
        "Diqqatni jamlash rejimi",
        "Generativ oq shovqin",
        "Taqvim va jadval sinxronizatsiyasi",
      ],
    },
  ];

  const parentVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div 
      className="bg-[#212121] rounded-[1.5rem] md:rounded-[2rem] p-5 sm:p-6 md:p-8 flex flex-col gap-4 border border-white/5 relative h-full min-h-[420px] overflow-hidden"
      id="features-section"
    >
      {/* Subtle .bg-noise overlay */}
      <div 
        className="bg-noise absolute inset-0 opacity-[0.05] pointer-events-none z-0"
        id="features-noise-backplate"
      />

      {/* Bento Card Header */}
      <div className="flex justify-between items-center px-2 py-1 relative z-10" id="features-bento-header">
        <h3 className="text-base sm:text-lg leading-tight text-[#E1E0CC] text-left">
          Studiya darajasidagi ish oqimlari. <br/>
          <span className="text-gray-500 font-light text-xs sm:text-sm">Sof tasavvur uchun yaratilgan. San'at bilan ta'minlangan.</span>
        </h3>
        <div className="flex gap-1.5" id="carousel-indicator-dots">
          <div className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8]/20" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8]/20" />
        </div>
      </div>

      {/* Sub-cards Grid */}
      <motion.div
        ref={containerRef}
        variants={parentVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-grow relative z-10"
        id="features-bento-grid"
      >
        {cardsData.map((card, idx) => {
          if (card.type === "video") {
            return (
              <motion.div
                key={card.id}
                variants={cardVariants}
                className="relative rounded-xl overflow-hidden bg-black border border-white/5 group h-[160px] sm:h-auto min-h-[160px] cursor-pointer shadow-lg"
                id={`feature-subcard-${idx}`}
              >
                <video
                  src={card.videoUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none z-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <div className="absolute bottom-4 left-4 z-20 text-[11px] font-mono font-medium text-primary select-none">
                  {card.title}
                </div>
              </motion.div>
            );
          }

          return (
            <motion.div
              key={card.id}
              variants={cardVariants}
              className="bg-black/40 p-5 rounded-xl border border-white/5 flex flex-col justify-between hover:border-white/10 transition-colors shadow-lg relative group overflow-hidden"
              id={`feature-subcard-${idx}`}
            >
              <div>
                {/* Custom Icon Wrapper */}
                <div className="w-7 h-7 rounded-md bg-[#DEDBC8]/10 flex items-center justify-center mb-3 text-primary">
                  {card.icon}
                </div>

                <div className="text-xs font-bold mb-3 uppercase tracking-tighter text-[#E1E0CC] flex items-center justify-between">
                  <span>{card.title}</span>
                  <span className="opacity-40 font-mono text-[10px]">({card.number})</span>
                </div>

                {/* Checklist (Middle) */}
                <div className="flex flex-col gap-2 my-2 text-left" id={`sublist-items-${idx}`}>
                  {card.checklist?.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-center gap-2">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#DEDBC8" strokeWidth="3" className="flex-shrink-0">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <span className="text-[10px] text-gray-400 font-light font-sans tracking-wide leading-tight">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Trigger Link with Rotated Arrow */}
              <div className="flex items-center gap-1.5 text-[10px] text-primary/60 group-hover:text-primary transition-colors cursor-pointer mt-4 pt-2 border-t border-white/2 select-none">
                <span>Batafsil</span> 
                <ArrowRight className="w-3 h-3 rotate-[-45deg] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
