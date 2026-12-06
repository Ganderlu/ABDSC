"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
}

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: (custom: { delay: number; y: number; duration: number }) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom.delay,
      duration: custom.duration,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.6,
}: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      custom={{ delay, y, duration }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}
