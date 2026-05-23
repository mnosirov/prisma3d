import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { WordsPullUp } from "./WordsPullUp";

interface HeroSectionProps {
  onNavClick?: (section: string) => void;
}

export function HeroSection({ onNavClick }: HeroSectionProps) {
  const customEase = [0.16, 1, 0.3, 1];

  const fadeUpVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: (customDelay: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: customDelay,
        ease: customEase,
      },
    }),
  };

  const navItems = [
    { label: "Tariximiz", target: "about" },
    { label: "Kollektiv", target: "features" },
    { label: "Mahorat darslari", target: "features" },
    { label: "Dasturlar", target: "features" },
    { label: "Aloqa", target: "inquiries" },
  ];

  return (
    <section 
      className="h-[85vh] lg:h-[58vh] xl:h-[58vh] min-h-[500px] w-full p-4 md:p-6 bg-black relative flex flex-col justify-between overflow-hidden"
      id="hero-section"
    >
      {/* Outer rounded container carrying the cinematic video and content */}
      <div 
        className="w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden relative flex flex-col justify-between p-6 md:p-12 border border-white/5"
        id="hero-cinematic-container"
      >
        {/* Background video */}
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
          id="hero-bg-video"
        />

        {/* Noise overlay */}
        <div 
          className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none z-10"
          id="hero-noise-overlay"
        />

        {/* Gradient overlay */}
        <div 
          className="bg-gradient-to-b from-black/30 via-transparent to-black/60 absolute inset-0 z-10 pointer-events-none"
          id="hero-gradient-overlay"
        />

        {/* Navbar */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-[95%] sm:w-auto flex justify-center"
          id="hero-navbar-wrapper"
        >
          <div 
            className="bg-black/95 backdrop-blur-md rounded-b-2xl sm:rounded-b-3xl px-3 py-2.5 sm:px-6 sm:py-3 md:px-10 border-x border-b border-[#E1E0CC]/15 flex items-center justify-center shadow-2xl max-w-full"
            id="hero-navbar-pills"
          >
            <nav className="flex items-center justify-center gap-2 sm:gap-6 md:gap-10 flex-wrap sm:flex-nowrap">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => onNavClick?.(item.target)}
                  style={{ color: "rgba(225, 224, 204, 0.8)" }}
                  className="text-[8px] xs:text-[9px] sm:text-[10px] md:text-xs tracking-widest font-medium uppercase cursor-pointer hover:text-[#E1E0CC] transition-colors focus:outline-none whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Hero Content (bottom-aligned) */}
        <div 
          className="mt-auto w-full z-20 flex flex-col justify-end"
          id="hero-bottom-content-panel"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            {/* Giant Title Column (Left) */}
            <div className="md:col-span-8 flex items-end">
              <WordsPullUp
                text="Osmon"
                showAsterisk={true}
                className="font-medium prisma-text select-none text-[#E1E0CC]"
                style={{ color: "#E1E0CC" }}
              />
            </div>

            {/* Paragraph Description and CTA Button (Right) */}
            <div className="md:col-span-4 flex flex-col gap-6 items-start md:pb-4 max-w-[340px] ml-auto">
              <motion.p
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={0.5}
                className="text-xs sm:text-sm leading-snug text-[#DEDBC8]/70 text-left"
                id="hero-description-paragraph"
              >
                Osmon – bu joylashuv, maqom yoki yorliqlarga emas, balki o'ziga xos dunyoqarashlar orqali yuksak salohiyatlarni kashf etish ishtiyoqiga tayangan vizual rassomlar va rejissyorlarning xalqaro tarmog'idir.
              </motion.p>

              <motion.button
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={0.7}
                onClick={() => onNavClick?.("features")}
                className="group flex items-center gap-2 bg-[#DEDBC8] text-black rounded-full p-1 pl-6 w-fit cursor-pointer transition-all outline-none"
                id="hero-cta-button"
              >
                <span className="font-medium text-sm">Laboratoriyaga qo'shiling</span>
                <div 
                  className="bg-black text-primary rounded-full w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  id="hero-cta-arrow-wrapper"
                >
                  <ArrowRight className="w-5 h-5 text-primary" />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
