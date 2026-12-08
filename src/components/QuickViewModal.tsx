import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus } from 'lucide-react';
import { METALS } from '../data/products';
import type { MetalKey } from '../data/products';
import { useStore } from '../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, setIsCartOpen } = useStore();
  const [metal, setMetal] = useState<MetalKey>('gold');
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [openAccordion, setOpenAccordion] = useState<'details' | 'delivery' | null>('details');

  useEffect(() => {
    if (quickViewProduct) {
      setMetal(quickViewProduct.defaultMetal);
      setZoomed(false);
      setOpenAccordion('details');
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setQuickViewProduct]);

  const handleImageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[960px] bg-white text-black grid grid-cols-1 md:grid-cols-12 shadow-2xl"
          >
            {/* Close */}
            <button
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close"
              className="absolute top-5 right-5 z-20 p-2 text-black/60 hover:text-black transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 stroke-[1.25]" />
            </button>

            {/* Left: Smooth Dior Click-to-Pan-Zoom Photo */}
            <div
              onClick={() => setZoomed((z) => !z)}
              onMouseMove={handleImageMove}
              onMouseLeave={() => setZoomed(false)}
              className={`md:col-span-6 bg-[#F5F4F1] aspect-square md:aspect-auto md:min-h-[560px] overflow-hidden relative select-none ${
                zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover transition-transform duration-500 ease-out"
                style={{
                  transform: zoomed ? 'scale(2.1)' : 'scale(1)',
                  transformOrigin: `${origin.x}% ${origin.y}%`,
                }}
              />
              <span className="pointer-events-none absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.2em] text-black/55 bg-white/80 px-2.5 py-1">
                {zoomed ? 'Click to reset' : 'Click to zoom'}
              </span>
            </div>

            {/* Right: Minimal Product Specification */}
            <div className="md:col-span-6 p-8 sm:p-12 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#767676]">
                    SOLA
                  </p>
                  <h3 className="font-serif text-3xl sm:text-[34px] font-light tracking-[0.02em] leading-tight">
                    {quickViewProduct.name}
                  </h3>
                  <p className="text-[14px] tracking-[0.08em] pt-1">
                    ${(quickViewProduct.price + METALS[metal].priceDelta).toLocaleString()}
                  </p>
                </div>

                <p className="text-[13px] leading-[1.8] text-[#555555] font-light">
                  {quickViewProduct.description}
                </p>

                {/* Metal Selector */}
                <div className="pt-2 space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#767676]">
                    Finish — <span className="text-black">{METALS[metal].label}</span>
                  </p>
                  <div className="flex items-center gap-3">
                    {quickViewProduct.availableMetals.map((mKey) => {
                      const active = metal === mKey;
                      return (
                        <button
                          key={mKey}
                          onClick={() => setMetal(mKey)}
                          aria-label={METALS[mKey].label}
                          title={METALS[mKey].label}
                          className={`w-6 h-6 rounded-full transition-all cursor-pointer ${
                            active
                              ? 'ring-1 ring-black ring-offset-2 ring-offset-white'
                              : 'opacity-60 hover:opacity-100'
                          }`}
                          style={{ backgroundColor: METALS[mKey].swatch }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Primary Rectangular Dior CTA */}
                <button
                  onClick={() => {
                    addToCart(quickViewProduct.id, metal);
                    setQuickViewProduct(null);
                    setIsCartOpen(true);
                  }}
                  className="w-full py-4 bg-black text-white text-[11px] uppercase tracking-[0.24em] hover:bg-black/85 transition-colors cursor-pointer"
                >
                  Add to Bag
                </button>

                {/* Hairline Accordions */}
                <div className="border-t border-black/10 pt-2">
                  <div className="border-b border-black/10">
                    <button
                      onClick={() =>
                        setOpenAccordion(openAccordion === 'details' ? null : 'details')
                      }
                      className="w-full py-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] cursor-pointer"
                    >
                      <span>Details &amp; Size</span>
                      {openAccordion === 'details' ? (
                        <Minus className="w-3.5 h-3.5 stroke-[1.25]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 stroke-[1.25]" />
                      )}
                    </button>
                    {openAccordion === 'details' && (
                      <ul className="pb-4 space-y-1.5 text-[12px] text-[#555555] font-light">
                        <li>
                          Dimensions: {quickViewProduct.heightMm} mm × {quickViewProduct.widthMm} mm
                        </li>
                        <li>Weight: {quickViewProduct.weightGrams} g per earring</li>
                        {quickViewProduct.materials.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="border-b border-black/10">
                    <button
                      onClick={() =>
                        setOpenAccordion(openAccordion === 'delivery' ? null : 'delivery')
                      }
                      className="w-full py-3.5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] cursor-pointer"
                    >
                      <span>Shipping &amp; Returns</span>
                      {openAccordion === 'delivery' ? (
                        <Minus className="w-3.5 h-3.5 stroke-[1.25]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 stroke-[1.25]" />
                      )}
                    </button>
                    {openAccordion === 'delivery' && (
                      <p className="pb-4 text-[12px] leading-relaxed text-[#555555] font-light">
                        Ships in a soft travel box. Free express shipping on orders over $250,
                        with free 30-day returns.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
