import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, METALS } from '../data/products';
import type { CategoryKey, MetalKey, Product } from '../data/products';
import { useStore } from '../context/StoreContext';

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'hoops', label: 'Hoops' },
  { key: 'drops', label: 'Drops' },
  { key: 'cuffs', label: 'Ear Cuffs' },
  { key: 'studs', label: 'Studs' },
];

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { setQuickViewProduct, addToCart } = useStore();
  const [selectedMetal, setSelectedMetal] = useState<MetalKey>(product.defaultMetal);

  const displayPrice = product.price + METALS[selectedMetal].priceDelta;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col items-center text-center"
    >
      {/* Pure Gallery Frame */}
      <div
        onClick={() => setQuickViewProduct(product)}
        className="relative w-full aspect-[4/5] bg-[#F5F4F1] overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
        />

        {/* Subtle Hover Quick-Add Strip */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-white/95 backdrop-blur-sm border-t border-black/8 flex">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="flex-1 py-3.5 text-[10px] uppercase tracking-[0.2em] text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            Quick View
          </button>
          <span className="w-[1px] bg-black/10" />
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product.id, selectedMetal);
            }}
            className="flex-1 py-3.5 text-[10px] uppercase tracking-[0.2em] text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            Add to Bag
          </button>
        </div>
      </div>

      {/* Minimal Centered Typography */}
      <div className="pt-5 space-y-1.5">
        <h3
          onClick={() => setQuickViewProduct(product)}
          className="font-serif text-[21px] font-normal text-black tracking-[0.02em] cursor-pointer hover:opacity-65 transition-opacity"
        >
          {product.name}
        </h3>

        <p className="text-[11px] text-[#767676] font-light tracking-[0.04em]">
          {METALS[selectedMetal].label}
        </p>

        <p className="text-[12px] text-black tracking-[0.08em] pt-0.5">
          ${displayPrice.toLocaleString()}
        </p>

        {/* Quiet Metal Dots */}
        {product.availableMetals.length > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            {product.availableMetals.map((mKey) => {
              const active = selectedMetal === mKey;
              return (
                <button
                  key={mKey}
                  onClick={() => setSelectedMetal(mKey)}
                  aria-label={`Select ${METALS[mKey].label}`}
                  title={METALS[mKey].label}
                  className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                    active ? 'ring-1 ring-black ring-offset-2 ring-offset-white' : 'opacity-55 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: METALS[mKey].swatch }}
                />
              );
            })}
          </div>
        )}
      </div>
    </motion.article>
  );
};

export const CollectionSection: React.FC = () => {
  const [category, setCategory] = useState<CategoryKey>('all');

  const filtered = useMemo(() => {
    return category === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <section id="collection" className="bg-white py-24 sm:py-32">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-12">
        {/* Centered Dior-Style Section Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#767676] mb-3">
            Shop
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-black tracking-[0.02em]">
            Earrings
          </h2>
        </div>

        {/* Hairline Category Filter Tabs */}
        <div className="flex items-center justify-center gap-7 sm:gap-10 border-b border-black/10 mb-14 overflow-x-auto">
          {CATEGORIES.map((cat) => {
            const active = category === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setCategory(cat.key)}
                className={`relative pb-4 text-[11px] uppercase tracking-[0.22em] whitespace-nowrap transition-colors cursor-pointer ${
                  active ? 'text-black' : 'text-[#8A8A8A] hover:text-black'
                }`}
              >
                {cat.label}
                {active && (
                  <motion.span
                    layoutId="diorTabUnderline"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-black"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Clean 3-Column Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
