import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const HeroSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.08]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen min-h-[640px] w-full overflow-hidden bg-black">
      {/* Full-bleed Campaign Photograph */}
      <motion.div style={{ scale: imgScale }} className="absolute inset-0">
        <img
          src="/images/hero-editorial.jpg"
          alt="SOLA Gold Earrings"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25" />
      </motion.div>

      {/* Clean Centered Overlay */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative z-10 h-full flex flex-col items-center justify-end pb-16 sm:pb-24 px-6 text-center text-white"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] uppercase tracking-[0.28em] font-light text-white/85 mb-4"
        >
          New Collection
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-light tracking-[0.04em] leading-[1.05]"
        >
          Everyday Earrings
        </motion.h1>

        <motion.a
          href="#collection"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="mt-8 inline-block text-[11px] uppercase tracking-[0.24em] pb-1.5 border-b border-white/80 hover:border-white hover:opacity-75 transition-all"
        >
          Shop the Collection
        </motion.a>
      </motion.div>
    </section>
  );
};
