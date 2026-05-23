/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { InquirySection } from "./components/InquirySection";

export default function App() {
  const handleScrollToSection = (targetSection: string) => {
    let elementId = "";
    if (targetSection === "about") {
      elementId = "about-card";
    } else if (targetSection === "features") {
      elementId = "features-section";
    } else if (targetSection === "inquiries") {
      elementId = "inquiries-section";
    }

    if (elementId) {
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div 
      className="bg-black min-h-screen text-gray-300 antialiased overflow-x-hidden selection:bg-[#DEDBC8] selection:text-black"
      id="app-root-container"
    >
      {/* Cinematic Hero Block */}
      <HeroSection onNavClick={handleScrollToSection} />

      {/* Bento Grid Layout holding the About and Features sections */}
      <div 
        className="w-full grid grid-cols-12 gap-4 px-4 pb-4 md:px-6 md:pb-6 relative z-10"
        id="lower-sections-bento-grid"
      >
        <div className="col-span-12 lg:col-span-5 h-full" id="about-span-container">
          <AboutSection />
        </div>
        <div className="col-span-12 lg:col-span-7 h-full" id="features-span-container">
          <FeaturesSection />
        </div>
      </div>

      {/* Inquiry and Footer Zone */}
      <InquirySection />
    </div>
  );
}
