"use client";

import { motion, type Transition } from "framer-motion";
import { Clock3 } from "lucide-react";
import { revealItemVariants } from "@/components/scroll-reveal";

export type ServiceCardData = {
  name: string;
  price: string | number;
  duration?: string;
  note?: string;
  images: { pathname: string; url: string }[];
};

const liftTransition: Transition = { type: "spring", stiffness: 300, damping: 25 };
const liftHover = {
  y: -8,
  scale: 1.02,
  boxShadow:
    "0 18px 40px -16px rgba(211, 177, 108, 0.45), inset 0 0 0 1px rgba(211, 177, 108, 0.6)",
};

export function ServiceCard({ service }: { service: ServiceCardData }) {
  const { name, price, duration, note, images } = service;

  return (
    <motion.li
      variants={revealItemVariants}
      whileHover={liftHover}
      transition={liftTransition}
      className="relative flex min-h-28 flex-col justify-between bg-card p-5 hover:z-10 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h4 className="max-w-md text-sm font-medium leading-6 text-foreground">{name}</h4>
        <span className="shrink-0 font-serif text-lg text-primary">{price}</span>
      </div>
      {(duration || note) && (
        <div className="mt-3">
          {duration && (
            <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              <Clock3 size={12} aria-hidden="true" /> {duration}
            </p>
          )}
          {note && <p className="mt-2 text-xs leading-5 text-muted-foreground">{note}</p>}
        </div>
      )}
      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {images.map((image) => (
            <img
              key={image.pathname}
              src={image.url}
              alt={`Realizacja: ${name}`}
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          ))}
        </div>
      )}
    </motion.li>
  );
}
