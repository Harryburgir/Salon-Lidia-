"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const revealEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
const revealViewport = { once: true, margin: "-100px" } as const;

export const revealItemVariants: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: revealEase },
  },
};

export const revealGroupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
};

export function Reveal({ children, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={revealItemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({ children, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={revealGroupVariants}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className }: RevealProps) {
  return (
    <motion.div className={className} variants={revealItemVariants}>
      {children}
    </motion.div>
  );
}
