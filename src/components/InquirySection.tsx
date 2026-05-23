import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";

export function InquirySection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() !== "") {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section 
      className="bg-black py-16 sm:py-24 border-t border-white/5 relative overflow-hidden"
      id="inquiries-section"
    >
      <div 
        className="bg-noise absolute inset-0 opacity-[0.05] pointer-events-none z-0"
        id="inquiries-noise"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Main Info Column (Left) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span 
              className="text-[#DEDBC8] text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase block"
              id="inquiries-label"
            >
              Aloqaga chiqing
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#E1E0CC] max-w-lg leading-[1.1]">
              Yangi g'oyangiz uchun muloqotni boshlang.
            </h2>
            <p className="text-gray-400 text-sm sm:text-base font-light max-w-md leading-relaxed">
              Biz butun dunyodagi brendlar, rejissyorlar, prodyuserlar va distribyutorlik leybllari bilan hamkorlik qilishni orziqib kutamiz. Biz bilan bevosita bog'laning yoki laboratoriyamizning eksperimental xabarlariga obuna bo'ling.
            </p>
            
            <div className="pt-4 space-y-1 text-xs sm:text-sm font-mono text-[#DEDBC8]/70">
              <p>TO'G'RIDAN-TO'G'RI EMAIL — <a href="mailto:lab@prisma.studio" className="hover:text-primary transition-colors hover:underline">LAB@PRISMA.STUDIO</a></p>
              <p>VIZUAL LAB IDORASI — BERLIN ND-10</p>
            </div>
          </div>

          {/* Form and Social Link Column (Right) */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div className="bg-[#101010] p-6 sm:p-8 rounded-2xl border border-white/5 shadow-xl relative overflow-hidden text-left">
              <h3 className="text-[#E1E0CC] font-medium text-base sm:text-lg mb-4">
                Yopiq xabarlarga a'zo bo'ling
              </h3>

              {submitted ? (
                <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 bg-primary/10 border border-white/10 text-primary p-4 rounded-xl text-xs sm:text-sm"
                  id="inquiry-success-notif"
                >
                  <Check className="w-5 h-5 flex-shrink-0" />
                  <span>Muvaffaqiyatli yakunlandi. Siz Osmon ro'yxatiga qo'shildingiz.</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <div className="relative flex items-center">
                    <input
                      type="email"
                      required
                      placeholder="sizning.emailingiz@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/60 rounded-full border border-white/10 px-5 py-3 text-xs sm:text-sm text-[#E1E0CC] placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-left"
                      id="inquiry-email-input"
                    />
                    <button
                      type="submit"
                      className="absolute right-1.5 bg-[#DEDBC8] text-black rounded-full p-2 hover:bg-[#c9c6b3] transition-colors focus:outline-none cursor-pointer"
                      title="Submit Email"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[10px] text-gray-400/50 pl-2 leading-tight">
                    * Obuna bo'lish orqali siz studiya byulletenlarini olishga rozilik bildirasiz. Istalgan vaqtda osongina obunani bekor qilishingiz mumkin.
                  </p>
                </form>
              )}
            </div>

            {/* Social handles */}
            <div className="text-left">
              <span className="text-gray-500 font-mono text-[10px] sm:text-xs tracking-wider uppercase block mb-3">
                Ijtimoiy tarmoqlar
              </span>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm font-light text-[#DEDBC8]/70">
                {["Instagram", "Vimeo", "Twitter", "LinkedIn"].map((platform) => (
                  <a
                    key={platform}
                    href={`https://${platform.toLowerCase()}.com`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary hover:underline transition-colors uppercase font-mono text-xs"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Minimalist credit line at bottom */}
        <div className="mt-16 sm:mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs font-mono text-gray-500">
          <p>© 2026 OSMON CREATIVE STUDIO. BARCHA HUQUQLAR HIMOYA QILINGAN.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-primary transition-colors">MAXFIYLIK SIYOSATI</a>
            <span>—</span>
            <a href="#terms" className="hover:text-primary transition-colors">MULOQOT SHARTLARI</a>
          </div>
        </div>
      </div>
    </section>
  );
}
