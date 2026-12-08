import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus } from 'lucide-react';
import { PRODUCTS, METALS } from '../data/products';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [confirmed, setConfirmed] = useState(false);

  const shippingFee = cartSubtotal >= 250 || cartSubtotal === 0 ? 0 : 15;
  const total = cartSubtotal + shippingFee;

  const handleCheckout = () => {
    setConfirmed(true);
    clearCart();
  };

  const close = () => {
    setIsCartOpen(false);
    setTimeout(() => setConfirmed(false), 300);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[420px] bg-white text-black flex flex-col border-l border-black/10"
          >
            {/* Header */}
            <div className="px-7 py-6 border-b border-black/10 flex items-center justify-between">
              <h2 className="text-[11px] uppercase tracking-[0.26em] font-normal">
                Shopping Bag
              </h2>
              <button
                onClick={close}
                aria-label="Close bag"
                className="p-1 text-black/60 hover:text-black transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.25]" />
              </button>
            </div>

            {confirmed ? (
              <div className="flex-1 flex flex-col items-center justify-center px-10 text-center space-y-5">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#767676]">
                  Order Confirmed
                </p>
                <h3 className="font-serif text-3xl font-light">Thanks for your order.</h3>
                <p className="text-[13px] text-[#555555] font-light leading-relaxed">
                  Your earrings are being packed and will ship out soon. We sent your receipt
                  to your inbox.
                </p>
                <button
                  onClick={close}
                  className="mt-4 px-8 py-3.5 bg-black text-white text-[11px] uppercase tracking-[0.22em] hover:bg-black/85 transition-colors cursor-pointer"
                >
                  Continue
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-10 text-center space-y-4">
                <p className="font-serif text-2xl font-light">Your bag is empty.</p>
                <p className="text-[12px] text-[#767676] font-light">
                  Take a look at our earrings to get started.
                </p>
                <button
                  onClick={close}
                  className="mt-2 text-[11px] uppercase tracking-[0.22em] pb-1 border-b border-black hover:opacity-60 transition-opacity cursor-pointer"
                >
                  Shop Earrings
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-7 py-6 divide-y divide-black/10">
                  {cart.map((item) => {
                    const product = PRODUCTS.find((p) => p.id === item.productId);
                    if (!product) return null;
                    const unitPrice = product.price + METALS[item.metal].priceDelta;

                    return (
                      <div key={item.key} className="py-5 first:pt-0 flex gap-5">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-24 object-cover bg-[#F5F4F1] shrink-0"
                        />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-serif text-lg font-normal leading-snug">
                                {product.name}
                              </h4>
                              <button
                                onClick={() => removeFromCart(item.key)}
                                className="text-[10px] uppercase tracking-[0.16em] text-[#767676] hover:text-black cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                            <p className="text-[11px] text-[#767676] font-light mt-0.5">
                              {METALS[item.metal].label}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-3">
                            <div className="inline-flex items-center border border-black/15">
                              <button
                                onClick={() => updateQuantity(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="p-1.5 hover:bg-black/5 cursor-pointer"
                              >
                                <Minus className="w-3 h-3 stroke-[1.25]" />
                              </button>
                              <span className="px-3 text-[11px]">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.key, 1)}
                                aria-label="Increase quantity"
                                className="p-1.5 hover:bg-black/5 cursor-pointer"
                              >
                                <Plus className="w-3 h-3 stroke-[1.25]" />
                              </button>
                            </div>
                            <span className="text-[12px] tracking-[0.06em]">
                              ${(unitPrice * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Totals Footer */}
                <div className="px-7 py-6 border-t border-black/10 space-y-4">
                  <div className="space-y-2 text-[12px] font-light text-[#555555]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${cartSubtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>{shippingFee === 0 ? 'Free' : `$${shippingFee}`}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-baseline pt-3 border-t border-black/10">
                    <span className="text-[11px] uppercase tracking-[0.2em]">Total</span>
                    <span className="text-[14px] tracking-[0.06em]">
                      ${total.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-black text-white text-[11px] uppercase tracking-[0.24em] hover:bg-black/85 transition-colors cursor-pointer"
                  >
                    Checkout
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
