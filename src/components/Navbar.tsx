import React, { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Navbar: React.FC = () => {
  const { cartCount, setIsCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md text-black border-b border-black/10 py-4'
          : 'bg-gradient-to-b from-black/35 to-transparent text-white py-6'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 grid grid-cols-3 items-center">
        {/* Left Navigation */}
        <nav className="flex items-center gap-7">
          <a
            href="#collection"
            className="text-[11px] uppercase tracking-[0.2em] font-normal hover:opacity-60 transition-opacity"
          >
            Earrings
          </a>
          <a
            href="#about"
            className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] font-normal hover:opacity-60 transition-opacity"
          >
            About
          </a>
        </nav>

        {/* Centered Brand Wordmark */}
        <a
          href="#"
          className="justify-self-center font-serif text-2xl sm:text-[28px] tracking-[0.34em] font-normal uppercase pl-[0.34em]"
        >
          SOLA
        </a>

        {/* Right Utility */}
        <div className="justify-self-end flex items-center gap-6">
          <a
            href="#contact"
            className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] font-normal hover:opacity-60 transition-opacity"
          >
            Contact
          </a>
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping bag"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] hover:opacity-60 transition-opacity cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 stroke-[1.4]" />
            <span className="hidden sm:inline">Bag</span>
            <span>({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
