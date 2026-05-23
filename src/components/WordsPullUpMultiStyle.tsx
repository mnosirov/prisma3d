import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { TextSegment } from "../types";

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  className?: string;
  style?: React.CSSProperties;
}

export function WordsPullUpMultiStyle({ segments, className = "", style }: WordsPullUpMultiStyleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10px" });

  // Map each segment to its words list so that we animate each word independently
  const wordsList = segments.flatMap((segment, segmentIndex) => {
    // Split by spaces but filter out empty items
    const words = segment.text.split(" ").filter(w => w !== "");
    return words.map((word, wordIndex) => ({
      word,
      className: segment.className,
      key: `${segmentIndex}-${wordIndex}`,
    }));
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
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
      className={`inline-flex flex-wrap justify-center ${className}`}
      style={style}
      id="multi-style-words-container"
    >
      {wordsList.map((item) => (
        <span key={item.key} className="inline-block overflow-hidden mr-[0.25em] last:mr-0 py-1">
          <motion.span
            variants={childVariants}
            className={`inline-block ${item.className || ""}`}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
