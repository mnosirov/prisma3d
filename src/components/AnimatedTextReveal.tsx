import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";

interface AnimatedLetterProps {
  char: string;
  index: number;
  totalChars: number;
  progress: MotionValue<number>;
  key?: React.Key;
}

function AnimatedLetter({ char, index, totalChars, progress }: AnimatedLetterProps) {
  const charProgress = index / totalChars;
  
  // Progressive start and end coordinates based on character rank
  const start = Math.max(0, charProgress - 0.1);
  const end = Math.min(1, charProgress + 0.05);
  
  // Safeguard against boundary overlap
  const safeStart = start;
  const safeEnd = end <= start ? start + 0.01 : end;

  const opacity = useTransform(progress, [safeStart, safeEnd], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}

interface AnimatedTextRevealProps {
  text: string;
  className?: string;
}

export function AnimatedTextReveal({ text, className = "" }: AnimatedTextRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  // Hook scroll tracking to the container lifecycle and screen boundaries
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const chars = text.split("");

  return (
    <p
      ref={containerRef}
      className={`leading-relaxed tracking-normal ${className}`}
      id="character-scroll-container"
    >
      {chars.map((char, index) => (
        <AnimatedLetter
          key={index}
          char={char}
          index={index}
          totalChars={chars.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}
