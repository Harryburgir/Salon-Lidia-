"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

const MotionLink = motion(Link);

const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const textReveal: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const buttonsStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const buttonReveal: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};

const photoReveal: Variants = {
  hidden: { scale: 0.95, y: 40 },
  show: {
    scale: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero({ location = "" }: { location?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-[min(850px,100svh)] items-center overflow-hidden bg-background pt-24">
        <motion.div
          className="absolute inset-0"
          variants={photoReveal}
          initial="hidden"
          animate="show"
        >
          <Image
            src="/images/lidia-welcome-portrait.png"
            alt="Czarno-biały portret kobiety i mężczyzny w eleganckim stylu"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#090806]/90 via-[#100e0a]/60 to-[#14110b]/20" />
        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 sm:px-10 lg:px-12">
          <motion.div
            className="max-w-2xl text-white"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <motion.p variants={textReveal} className="mb-6 text-xs uppercase tracking-[0.32em] text-white/80">
              Lidia · Salon Kosmetyczny{location ? ` · ${location}` : ""}
            </motion.p>
            <motion.h1 variants={textReveal} className="font-serif text-5xl font-light leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Chwila dla Ciebie.<br />
              <span className="italic text-primary">Piękno w Twoim rytmie.</span>
            </motion.h1>
            <motion.p variants={textReveal} className="mt-7 max-w-lg text-base leading-7 text-white/85 sm:text-lg">
              Zatrzymaj się na moment i zadbaj o siebie. Odkryj zabiegi pielęgnacyjne dopasowane do Twoich potrzeb.
            </motion.p>
            <motion.div variants={buttonsStagger} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <MotionLink
                href="#uslugi"
                variants={buttonReveal}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-14 items-center justify-center gap-3 bg-primary px-7 text-xs uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-[#e5cb91]"
              >
                Poznaj ofertę <ArrowRight size={16} aria-hidden="true" />
              </MotionLink>
              <MotionLink
                href="#kontakt"
                variants={buttonReveal}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-14 items-center justify-center border border-white/60 px-7 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10"
              >
                Zapytaj o wizytę
              </MotionLink>
            </motion.div>
          </motion.div>
        </div>
        <a href="#o-salonie" aria-label="Przewiń do informacji o salonie" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 transition-colors hover:text-white">
          <ArrowDown size={20} aria-hidden="true" />
        </a>
      </section>
    </MotionConfig>
  );
}
