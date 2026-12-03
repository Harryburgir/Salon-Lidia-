"use client";

import { AnimatePresence, motion, type Transition } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { revealGroupVariants, revealItemVariants } from "@/components/scroll-reveal";
import { ServiceCard, type ServiceCardData } from "@/components/service-card";

const expandTransition: Transition = {
  height: { type: "spring", stiffness: 300, damping: 25 },
  opacity: { duration: 0.35 },
};
const chevronTransition: Transition = { type: "spring", stiffness: 300, damping: 25 };

type ServiceCategoryAccordionProps = {
  id: string;
  title: string;
  intro: string;
  index: number;
  defaultOpen: boolean;
  services: ServiceCardData[];
};

export function ServiceCategoryAccordion({
  id,
  title,
  intro,
  index,
  defaultOpen,
  services,
}: ServiceCategoryAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isSettled, setIsSettled] = useState(true);
  const panelId = `${id}-panel`;

  return (
    <motion.section variants={revealItemVariants} id={id} className="scroll-mt-24 border-b border-border">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={isOpen ? panelId : undefined}
          onClick={() => setIsOpen((open) => !open)}
          className="flex w-full cursor-pointer items-center justify-between gap-5 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span className="block">
            <span className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-primary">
              {String(index + 1).padStart(2, "0")} · {services.length} usług
            </span>
            <span className="block font-serif text-2xl font-normal text-foreground sm:text-3xl">{title}</span>
            <span className="mt-2 block max-w-2xl text-sm leading-6 text-muted-foreground">{intro}</span>
          </span>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={chevronTransition}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-primary"
          >
            <ArrowDown size={17} strokeWidth={1.4} />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="panel"
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={expandTransition}
            onAnimationStart={() => setIsSettled(false)}
            onAnimationComplete={() => setIsSettled(true)}
            style={{ overflow: isSettled ? "visible" : "hidden" }}
          >
            <motion.ul
              variants={revealGroupVariants}
              initial="hidden"
              animate="visible"
              className="grid gap-px border-t border-border bg-border sm:grid-cols-2"
            >
              {services.map((service) => (
                <ServiceCard key={service.name} service={service} />
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
