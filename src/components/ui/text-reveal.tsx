"use client";

import { FC, ReactNode, useRef, useState, useEffect } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextRevealByWordProps {
  text: string;
  className?: string;
}

const TextRevealByWord: FC<TextRevealByWordProps> = ({ text, className }) => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const [startAnimation, setStartAnimation] = useState(false);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });
  const words = text.split(" ");

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartAnimation(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={targetRef} className={cn("relative z-0", className)}>
      <div
        className={
          "mx-auto flex h-full max-w-4xl items-center bg-transparent px-2 py-4 md:px-4 md:py-6"
        }
      >
        <p
          className={
            "flex flex-wrap text-lg font-bold leading-relaxed md:text-xl lg:text-2xl xl:text-3xl"
          }
        >
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word 
                key={i} 
                progress={scrollYProgress} 
                range={[start, end]}
                index={i}
                startAnimation={startAnimation}
              >
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </div>
  );
};

interface WordProps {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  index: number;
  startAnimation: boolean;
}

const Word: FC<WordProps> = ({ children, progress, range, index, startAnimation }) => {
  // fade from 0 → 1 opacity
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: startAnimation ? 1 : 0 
      }}
      transition={{ 
        duration: 0.3,
        delay: startAnimation ? index * 0.1 : 0,
        ease: "easeOut"
      }}
      className="relative mx-1 lg:mx-2.5 text-black dark:text-white"
    >
      {children}
    </motion.span>
  );
};

export { TextRevealByWord };