import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { PRODUCTS, METALS } from '../data/products';
import type { Product, MetalKey, EarSlotKey } from '../data/products';

export interface CartItem {
  key: string; // `${productId}-${metal}`
  productId: string;
  metal: MetalKey;
  quantity: number;
}

export interface EarStackPiece {
  productId: string;
  metal: MetalKey;
}

export type EarStackState = Partial<Record<EarSlotKey, EarStackPiece>>;

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  giftWrap: boolean;
  setGiftWrap: (v: boolean) => void;
  promoCode: string;
  applyPromo: (code: string) => boolean;
  promoDiscount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (productId: string, metal: MetalKey, qty?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;
  earStack: EarStackState;
  setSlotPiece: (slot: EarSlotKey, piece: EarStackPiece | null) => void;
  applyStackPreset: (preset: 'minimal' | 'editorial' | 'mixed') => void;
  addStackToCart: () => void;
  cursorText: string;
  setCursorText: (label: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const DEFAULT_STACK: EarStackState = {
  lobe1: { productId: 'molten-teardrop-hoop', metal: 'gold' },
  lobe2: { productId: 'solis-concave-stud', metal: 'gold' },
  conch: { productId: 'ribbed-architect-cuff', metal: 'silver' },
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('sola_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [giftWrap, setGiftWrap] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [earStack, setEarStack] = useState<EarStackState>(DEFAULT_STACK);
  const [cursorText, setCursorText] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('sola_cart_v1', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.clearTimeout((window as unknown as { __solaToast?: number }).__solaToast);
    (window as unknown as { __solaToast?: number }).__solaToast = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (productId: string, metal: MetalKey, qty = 1) => {
      const key = `${productId}-${metal}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + qty } : item
          );
        }
        return [...prev, { key, productId, metal, quantity: qty }];
      });
      const product = PRODUCTS.find((p) => p.id === productId);
      if (product) {
        showToast(`Added ${product.name} (${METALS[metal].shortLabel}) to bag`);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode('');
    setGiftWrap(false);
  }, []);

  const applyPromo = useCallback((code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'SOLA20' || clean === 'ATELIER15') {
      setPromoCode(clean);
      return true;
    }
    return false;
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product) return acc;
    const unitPrice = product.price + METALS[item.metal].priceDelta;
    return acc + unitPrice * item.quantity;
  }, 0);

  const promoDiscount =
    promoCode === 'SOLA20'
      ? Math.round(cartSubtotal * 0.2)
      : promoCode === 'ATELIER15'
      ? Math.round(cartSubtotal * 0.15)
      : 0;

  const setSlotPiece = useCallback((slot: EarSlotKey, piece: EarStackPiece | null) => {
    setEarStack((prev) => {
      const next = { ...prev };
      if (!piece) {
        delete next[slot];
      } else {
        next[slot] = piece;
      }
      return next;
    });
  }, []);

  const applyStackPreset = useCallback((preset: 'minimal' | 'editorial' | 'mixed') => {
    if (preset === 'minimal') {
      setEarStack({
        lobe1: { productId: 'solis-concave-stud', metal: 'gold' },
        helix: { productId: 'ribbed-architect-cuff', metal: 'gold' },
      });
    } else if (preset === 'editorial') {
      setEarStack({
        lobe1: { productId: 'veridian-prism-drop', metal: 'gold' },
        lobe2: { productId: 'aether-arc-threader', metal: 'gold' },
        conch: { productId: 'ribbed-architect-cuff', metal: 'gold' },
      });
    } else {
      setEarStack({
        lobe1: { productId: 'molten-teardrop-hoop', metal: 'gold' },
        lobe2: { productId: 'baroque-luna-drop', metal: 'rosegold' },
        conch: { productId: 'ribbed-architect-cuff', metal: 'silver' },
        helix: { productId: 'solis-concave-stud', metal: 'silver' },
      });
    }
  }, []);

  const addStackToCart = useCallback(() => {
    const pieces = Object.values(earStack).filter(Boolean) as EarStackPiece[];
    if (pieces.length === 0) return;
    pieces.forEach((piece) => addToCart(piece.productId, piece.metal, 1));
    setIsCartOpen(true);
    showToast(`Added ${pieces.length}-piece custom ear stack to bag`);
  }, [earStack, addToCart, showToast]);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        giftWrap,
        setGiftWrap,
        promoCode,
        applyPromo,
        promoDiscount,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        quickViewProduct,
        setQuickViewProduct,
        earStack,
        setSlotPiece,
        applyStackPreset,
        addStackToCart,
        cursorText,
        setCursorText,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
