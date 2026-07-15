import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product, mockProducts } from "./data";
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
  delivery_address?: any;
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
  
  // Dynamic Data State
  products: Product[];
  fetchProducts: () => Promise<void>;
  
  // Checkout extras
  giftWrap: boolean;
  
  // Actions
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  applyPromo: (code: string) => void;
  placeOrder: (total: number, address?: any, paymentMethod?: string) => string;
  
  toggleWishlist: (productId: string) => void;
  
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setLoginOpen: (open: boolean) => void;
  setSidebarOpen: (open: boolean) => void;
  setAddressOpen: (open: boolean) => void;
  
  login: (phone: string) => Promise<void>;
  logout: () => void;
  
  setIntentToCheckout: (intent: boolean) => void;
  toggleGiftWrap: () => void;
  
  logActivity: (productId: string, actionType: string) => Promise<void>;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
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
      
      products: mockProducts,
      
      fetchProducts: async () => {
        try {
          const { data, count, error } = await supabase.from('products').select('*', { count: 'exact' });
          if (count === 0 || error?.code === '42P01') {
            if (!error) {
              const seedData = mockProducts.map(p => ({
                id: p.id,
                name: p.name,
                category: p.category,
                originalPrice: p.originalPrice,
                price: p.price,
                tag: p.tag,
                img: p.img,
                images: p.images,
                description: p.description,
                isBestSeller: p.isBestSeller,
                isNewArrival: p.isNewArrival,
                isTrending: p.isTrending,
                details: {}
              }));
              await supabase.from('products').insert(seedData);
              set({ products: mockProducts });
            }
          } else if (data && data.length > 0) {
            set({ products: data.map(d => ({ ...d, reviews: [] })) });
          }
        } catch (e) {
          console.error("Fetch products failed", e);
        }
      },
      
      giftWrap: false,
      
      addToCart: (product, quantity = 1) => {
        const { cart } = get();
        get().logActivity(product.id, "cart");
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
        const { cart } = get();
        set({ cart: cart.filter(item => item.product.id !== productId) });
      },
      
      clearCart: () => set({ cart: [], couponCode: "", appliedDiscount: 0, giftWrap: false }),
      
      applyPromo: (code) => {
        if (code.toUpperCase() === "NEWLAUNC") {
          set({ couponCode: code, appliedDiscount: 0.3 });
          return;
        }
        set({ couponCode: "", appliedDiscount: 0 });
      },
      
      placeOrder: (total, address, paymentMethod = "Google Pay") => {
        const { cart } = get();
        const orderId = "ORD" + Math.floor(Math.random() * 1000000);
        
        // Save to Supabase (fire and forget for now, realtime will sync it back to orders page)
        supabase.from('orders').insert({
          id: orderId,
          total: total,
          status: "Processing",
          items: cart,
          delivery_address: {
            ...address,
            paymentMethod: paymentMethod,
            paymentStatus: paymentMethod === "Cash on Delivery" ? "Pending" : "Paid"
          },
          payment_method: paymentMethod,
          payment_status: paymentMethod === "Cash on Delivery" ? "Pending" : "Paid",
          customer_phone: get().loggedInPhone
        }).then();
        
        get().clearCart();
        return orderId;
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
      
      login: async (phone) => {
        try {
          const { data: existingProfile, error: fetchError } = await supabase
            .from('profiles')
            .select('*')
            .eq('phone', phone)
            .maybeSingle();
            
          if (fetchError && fetchError.code !== 'PGRST116') {
             console.error(fetchError);
             toast.error("Database Error: Please run the SQL schema first!");
          }
            
          if (!existingProfile && !fetchError) {
            await supabase.from('profiles').insert({ phone: phone });
          }
          set({ isLoggedIn: true, loggedInPhone: phone, loginOpen: false });
        } catch (e: any) {
          toast.error(e.message || "Login failed");
          set({ isLoggedIn: true, loggedInPhone: phone, loginOpen: false });
        }
      },
      
      logout: () => {
        if (typeof document !== "undefined") {
          document.cookie = "shaaha_auth_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
        }
        set({ isLoggedIn: false, loggedInPhone: "" });
      },
      
      setIntentToCheckout: (intent) => set({ intentToCheckout: intent }),
      toggleGiftWrap: () => set({ giftWrap: !get().giftWrap }),
      
      logActivity: async (productId, actionType) => {
        const { loggedInPhone } = get();
        if (!loggedInPhone) return;
        await supabase.from('user_activities').insert({
          user_phone: loggedInPhone,
          product_id: productId,
          action_type: actionType
        });
      }
    }),
    {
      name: 'shaaha-storage'
    }
  )
);
