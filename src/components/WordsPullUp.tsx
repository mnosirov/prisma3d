import React, { useRef } from "react";
import { motion, useInView } from "motion/react";

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}

export function WordsPullUp({ text, className = "", showAsterisk = false, style }: WordsPullUpProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  const words = text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const childVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.div
      ref={containerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`inline-flex flex-wrap ${className}`}
      style={style}
      id="words-pullup-container"
    >
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <span key={i} className="inline-block overflow-hidden mr-[0.25em] last:mr-0 relative py-1">
            <motion.span
              variants={childVariants}
              className="inline-block relative pr-1"
            >
              {word}
              {isLast && showAsterisk && (
                <sup 
                  className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]"
                  id="prisma-superscript-asterisk"
                >
                  *
                </sup>
              )}
            </motion.span>
          </span>
        );
      })}
    </motion.div>
  );
}
