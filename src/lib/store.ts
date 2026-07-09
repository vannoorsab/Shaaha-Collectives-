import { create } from "zustand";
import { Product } from "./data";
import { toast } from "sonner";
import { supabase } from "./supabase";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: "Processing" | "Shipped" | "Delivered";
  items: CartItem[];
}

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  couponCode: string;
  appliedDiscount: number;
  
  // Modals state
  cartOpen: boolean;
  wishlistOpen: boolean;
  loginOpen: boolean;
  sidebarOpen: boolean;
  addressOpen: boolean;
  
  // User state
  isLoggedIn: boolean;
  loggedInPhone: string;
  intentToCheckout: boolean;
  
  // Checkout extras
  giftWrap: boolean;
  
  // Actions
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  applyPromo: (code: string) => void;
  placeOrder: (total: number) => string;
  
  toggleWishlist: (productId: string) => void;
  
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setLoginOpen: (open: boolean) => void;
  setSidebarOpen: (open: boolean) => void;
  setAddressOpen: (open: boolean) => void;
  
  login: (phone: string) => void;
  logout: () => void;
  
  setIntentToCheckout: (intent: boolean) => void;
  toggleGiftWrap: () => void;
}

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  wishlist: [],
  orders: [],
  couponCode: "",
  appliedDiscount: 0,
  
  cartOpen: false,
  wishlistOpen: false,
  loginOpen: false,
  sidebarOpen: false,
  addressOpen: false,
  
  isLoggedIn: false,
  loggedInPhone: "",
  intentToCheckout: false,
  
  giftWrap: false,
  
  addToCart: (product, quantity = 1) => {
    const { cart } = get();
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      set({
        cart: cart.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        )
      });
    } else {
      set({ cart: [...cart, { product, quantity }] });
    }
  },
  
  updateCartQty: (productId, delta) => {
    const { cart } = get();
    set({
      cart: cart.map(item => {
        if (item.product.id === productId) {
          return { ...item, quantity: Math.max(0, item.quantity + delta) };
        }
        return item;
      }).filter(item => item.quantity > 0)
    });
  },
  
  removeFromCart: (productId) => {
    set({ cart: get().cart.filter(item => item.product.id !== productId) });
  },
  
  clearCart: () => set({ cart: [], couponCode: "", appliedDiscount: 0 }),
  
  applyPromo: (code) => {
    if (code.trim().toLowerCase() === "newlaunch30") {
      set({ couponCode: code, appliedDiscount: 0.3 });
      toast.success("Promo code applied! 30% OFF applied.");
    } else {
      toast.error("Invalid coupon code");
    }
  },
  
  placeOrder: (total) => {
    const { cart } = get();
    if (cart.length === 0) return "";
    
    const newOrder: Order = {
      id: "ORD-" + Math.floor(Math.random() * 1000000).toString().padStart(6, "0"),
      date: new Date().toISOString(),
      total,
      status: "Processing",
      items: [...cart],
    };
    
    set((state) => ({
      orders: [newOrder, ...state.orders],
      cart: [],
      couponCode: "",
      appliedDiscount: 0,
      addressOpen: false,
    }));
    
    // Async push to Supabase
    supabase.from('orders').insert({
      id: newOrder.id,
      customer_phone: get().loggedInPhone || "Guest",
      total: total,
      status: newOrder.status,
      items: newOrder.items
    }).then(({ error }) => {
      if (error) console.error("Error saving order to Supabase:", error);
    });
    
    toast.success("Order Placed Successfully!");
    return newOrder.id;
  },
  
  toggleWishlist: (productId) => {
    const { wishlist } = get();
    if (wishlist.includes(productId)) {
      set({ wishlist: wishlist.filter(id => id !== productId) });
    } else {
      set({ wishlist: [...wishlist, productId] });
    }
  },
  
  setCartOpen: (open) => set({ cartOpen: open }),
  setWishlistOpen: (open) => set({ wishlistOpen: open }),
  setLoginOpen: (open) => set({ loginOpen: open }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setAddressOpen: (open) => set({ addressOpen: open }),
  
  login: (phone) => {
    set({ isLoggedIn: true, loggedInPhone: phone, loginOpen: false });
  },
  
  logout: () => {
    set({ isLoggedIn: false, loggedInPhone: "" });
  },
  
  setIntentToCheckout: (intent) => set({ intentToCheckout: intent }),
  toggleGiftWrap: () => set(state => ({ giftWrap: !state.giftWrap }))
}));
