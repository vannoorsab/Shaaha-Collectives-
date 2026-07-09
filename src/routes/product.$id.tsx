import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useStore } from "@/lib/store";
import { Heart, ChevronRight, Star, ShoppingBag, ShieldCheck, Truck, RefreshCw, StarHalf } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$id")({
  component: ProductDetails,
});

function ProductDetails() {
  const { id } = Route.useParams();
  const store = useStore();
  const product = store.products.find(p => p.id === id);
  const navigate = useNavigate();

  const [mainImg, setMainImg] = useState(product?.img || "");
  const [activeAccordion, setActiveAccordion] = useState("description");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      store.logActivity(product.id, "view");
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="py-32 text-center">
        <h1 className="text-4xl font-display mb-4">Product Not Found</h1>
        <Link to="/collections" className="text-[var(--rose-gold)] underline font-bold uppercase text-xs">Return to Shop</Link>
      </div>
    );
  }

  const isFav = store.wishlist.includes(product.id);

  const handleBuyNow = () => {
    store.addToCart(product, quantity);
    store.setCartOpen(true);
  };

  return (
    <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-8 lg:py-12 w-full">
      {/* Tagline */}
      <div className="text-right text-[10px] uppercase tracking-[0.2em] font-sans text-foreground/50 mb-4">
        clean, bold, luxury.
      </div>

      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[10px] font-button uppercase tracking-widest text-foreground/50 mb-8">
        <Link to="/" className="hover:text-[var(--rose-gold)]">Home</Link>
        <ChevronRight size={10} />
        <Link to="/collections" search={{ category: product.category }} className="hover:text-[var(--rose-gold)]">{product.category}</Link>
        <ChevronRight size={10} />
        <span className="text-foreground/80 font-bold truncate max-w-[150px]">{product.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/5] sm:aspect-square bg-[var(--cream)] rounded-3xl overflow-hidden border border-[var(--border)]/40 shadow-sm">
            <img src={mainImg || product.img} alt={product.name} className="w-full h-full object-cover" />
            <button 
              onClick={() => store.toggleWishlist(product.id)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex justify-center items-center hover:bg-white transition-colors border border-[var(--border)]/40 shadow-sm"
            >
              <Heart size={18} className={isFav ? "fill-[var(--rose-gold)] text-[var(--rose-gold)]" : "text-foreground/70"} />
            </button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-2">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setMainImg(img)}
                className={`w-20 h-24 sm:w-24 sm:h-28 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${mainImg === img ? "border-[var(--rose-gold)]" : "border-transparent opacity-60 hover:opacity-100"}`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--rose-gold)] bg-[var(--rose-gold)]/10 px-2.5 py-1 rounded-sm">{product.tag}</span>
            <div className="flex justify-between items-start mt-4">
              <h1 className="font-display text-3xl sm:text-4xl leading-tight">{product.name}</h1>
              <div className="flex items-center gap-3 mt-2">
                <button className="text-foreground/60 hover:text-[var(--rose-gold)] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                </button>
                <button onClick={() => store.toggleWishlist(product.id)} className="text-foreground/60 hover:text-[var(--rose-gold)] transition-colors">
                  <Heart size={20} className={isFav ? "fill-[var(--rose-gold)] text-[var(--rose-gold)]" : ""} />
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-4 mt-3 mb-6">
              <div className="flex items-end gap-3">
                <span className="text-3xl font-display font-bold text-[var(--foreground)]">₹{product.price}</span>
              </div>
              <span className="text-[10px] text-emerald-600 uppercase font-bold tracking-wider mb-1 bg-emerald-50 px-2 py-0.5 rounded">offers</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 mb-8 max-w-sm">
            {/* Quantity Selector */}
            <div className="flex items-center border-2 border-foreground/20 rounded-md w-max bg-white">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-1.5 hover:bg-[var(--beige)] transition-colors font-bold text-lg">-</button>
              <span className="px-4 py-1.5 font-bold font-mono">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-1.5 hover:bg-[var(--beige)] transition-colors font-bold text-lg">+</button>
            </div>

            {/* Actions */}
            <button 
              onClick={() => {
                store.addToCart(product, quantity);
                store.setCartOpen(true);
                toast.success("Added to cart!");
              }}
              className="w-full border-2 border-foreground text-foreground px-6 py-3 rounded text-sm font-button tracking-widest font-bold transition-colors hover:bg-foreground hover:text-white bg-transparent"
            >
              Add to cart
            </button>
            
            <button 
              onClick={handleBuyNow}
              className="w-full bg-foreground text-white border-2 border-foreground px-6 py-3 rounded text-sm font-button tracking-widest font-bold shadow-sm hover:bg-foreground/90 transition-all"
            >
              Buy now
            </button>
          </div>

          {/* Details (Flat list from sketch) */}
          <div className="space-y-6 font-sans border-t border-[var(--border)]/40 pt-8 mt-4">
            <div className="flex items-center gap-3 text-sm text-foreground/80">
              <RefreshCw size={16} className="text-foreground/50" />
              <span>7 days return policy.</span>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-2">details (description of product)</h3>
              <p className="text-sm text-foreground/70 leading-relaxed bg-[var(--beige)]/20 p-4 rounded-xl border border-[var(--border)]/30">
                {product.description}
              </p>
            </div>

            <div className="flex items-start gap-3 text-sm text-foreground/80 bg-white border border-[var(--border)]/30 p-4 rounded-xl shadow-sm">
              <Truck size={20} className="text-foreground/50 mt-0.5" />
              <div>
                <span className="font-bold block mb-1">Shipping details.</span>
                <span className="text-foreground/60">→ shipped within 3 working days</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Customer Reviews Section (From Sketch) */}
      <div id="reviews" className="mt-20 border-t border-[var(--border)]/40 pt-16 max-w-4xl mx-auto px-4 lg:px-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-3xl mb-2">Reviews</h2>
            <div className="flex items-center gap-2 text-foreground/60">
              <span>→ CX Reviews</span>
              <div className="flex text-[var(--rose-gold)]">
                <Star size={14} className="fill-[var(--rose-gold)]" /><Star size={14} className="fill-[var(--rose-gold)]" /><Star size={14} className="fill-[var(--rose-gold)]" /><Star size={14} className="fill-[var(--rose-gold)]" /><Star size={14} className="fill-[var(--rose-gold)]" />
              </div>
            </div>
          </div>
          <button className="border-b-2 border-foreground pb-1 text-xs font-bold uppercase tracking-wider hover:text-[var(--rose-gold)] hover:border-[var(--rose-gold)] transition-colors w-max">
            I write review
          </button>
        </div>
        
        {/* Review image thumbnails from sketch */}
        <div className="flex gap-4 overflow-x-auto pb-8 mb-8 border-b border-[var(--border)]/30">
          <div className="w-20 h-20 bg-[var(--beige)] border border-[var(--border)]/50 rounded flex-shrink-0 flex items-center justify-center text-foreground/30"><Star size={20}/></div>
          <div className="w-20 h-20 bg-[var(--beige)] border border-[var(--border)]/50 rounded flex-shrink-0 flex items-center justify-center text-foreground/30"><Star size={20}/></div>
          <div className="w-20 h-20 bg-[var(--beige)] border border-[var(--border)]/50 rounded flex-shrink-0 flex items-center justify-center text-foreground/30"><Star size={20}/></div>
          <div className="w-20 h-20 bg-[var(--beige)] border border-[var(--border)]/50 rounded flex-shrink-0 flex items-center justify-center text-foreground/30"><Star size={20}/></div>
        </div>

        {product.reviews.length > 0 ? (
          <div className="space-y-6">
            {product.reviews.map((rev, idx) => (
              <div key={idx} className="bg-[var(--cream)] p-6 rounded-2xl border border-[var(--border)]/30 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="font-bold text-sm block">{rev.author}</span>
                    <span className="text-[10px] text-foreground/50 uppercase tracking-wider font-bold">Verified Buyer • {rev.date}</span>
                  </div>
                  <div className="flex text-[var(--rose-gold)]">
                    {Array.from({length: rev.rating}).map((_, i) => <Star key={i} size={12} className="fill-[var(--rose-gold)]" />)}
                  </div>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed font-serif italic">"{rev.text}"</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-[var(--cream)] rounded-2xl border border-dashed text-foreground/50 text-sm">
            No reviews yet. Be the first to review this stunning piece!
          </div>
        )}
      </div>
    </div>
  );
}
