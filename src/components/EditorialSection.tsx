import React from 'react';
import { motion } from 'framer-motion';

export const EditorialSection: React.FC = () => {
  return (
    <section id="about" className="bg-white border-t border-black/10">
      {/* Simple Centered Statement */}
      <div className="max-w-3xl mx-auto px-6 py-24 sm:py-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="text-[10px] uppercase tracking-[0.28em] text-[#767676] mb-6"
        >
          About SOLA
        </motion.p>
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light leading-[1.3] text-black"
        >
          “Bold shapes that feel weightless — made to wear all day without ever pulling on
          your ears.”
        </motion.blockquote>
      </div>

      {/* Clean Two-Column Feature */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 pb-24 sm:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 aspect-[4/3] bg-[#F5F4F1] overflow-hidden"
          >
            <img
              src="/images/earring-pearl-drop.jpg"
              alt="SOLA Pearl Drop Earrings"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-5 max-w-md space-y-6"
          >
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#767676]">
              Materials
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl font-light text-black leading-[1.15]">
              18k Gold &amp; Real Pearls
            </h3>
            <p className="text-[13px] leading-[1.85] text-[#555555] font-light">
              Every pair is made with thick 18k gold plating over solid sterling silver and
              finished with hypoallergenic titanium posts, so they stay shiny and comfortable
              for sensitive ears.
            </p>
            <div className="pt-2">
              <a
                href="#collection"
                className="inline-block text-[11px] uppercase tracking-[0.22em] text-black pb-1 border-b border-black hover:opacity-55 transition-opacity"
              >
                Shop Earrings
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
