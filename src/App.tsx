import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionSection } from './components/CollectionSection';
import { EditorialSection } from './components/EditorialSection';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

const ToastBanner: React.FC = () => {
  const { toastMessage } = useStore();
  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-7 left-1/2 -translate-x-1/2 z-[60] px-6 py-3 bg-black text-white text-[11px] uppercase tracking-[0.2em] whitespace-nowrap shadow-xl"
        >
          {toastMessage}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-white text-black">
        <Navbar />
        <main>
          <HeroSection />
          <CollectionSection />
          <EditorialSection />
        </main>
        <Footer />
        <QuickViewModal />
        <CartDrawer />
        <ToastBanner />
      </div>
    </StoreProvider>
  );
};

export default App;
