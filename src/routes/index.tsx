import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import { useStore } from "@/lib/store";
import { CATEGORIES, Product } from "@/lib/data";
import { Heart, Search, Star, ArrowRight, X, Eye, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

// Image assets for Homepage
import editorial1 from "@/assets/editorial-1.jpg";
import editorial2 from "@/assets/editorial-2.jpg";
import heroFloral from "@/assets/hero-floral.png";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const store = useStore();
  const navigate = useNavigate();
  const [productTab, setProductTab] = useState("BEST SELLERS");

  // Fake countdown
  const [timeLeft, setTimeLeft] = useState("2 days 20 hours left");

  // Quick View State
  const [quickViewProduct, setQuickViewProduct] = useState<any>(null);

  // Recommendations State
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!store.isLoggedIn || !store.loggedInPhone) return;
    const fetchRecommendations = async () => {
      const { data } = await supabase
        .from('user_activities')
        .select('product_id')
        .eq('user_phone', store.loggedInPhone)
        .order('created_at', { ascending: false })
        .limit(10);
      
      if (data && data.length > 0) {
        // Find unique products from recent activities
        const uniqueIds = Array.from(new Set(data.map(a => a.product_id)));
        const recs = uniqueIds.map(id => store.products.find(p => p.id === id)).filter(Boolean) as Product[];
        setRecommendedProducts(recs.slice(0, 4)); // Show max 4
      }
    };
    fetchRecommendations();
  }, [store.isLoggedIn, store.loggedInPhone]);

  // Promo Banner Image Carousel
  const [currentPromoImage, setCurrentPromoImage] = useState(0);
  const promoImages = [heroFloral, editorial1, editorial2];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPromoImage(prev => (prev + 1) % promoImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [promoImages.length]);

  const tabbedProducts = useMemo(() => {
    return store.products.filter(p => {
      if (productTab === "BEST SELLERS") return p.isBestSeller;
      if (productTab === "NEW ARRIVALS") return p.isNewArrival;
      if (productTab === "TRENDING NOW") return p.isTrending;
      return true;
    }).slice(0, 8);
  }, [productTab]);

  return (
    <div className="w-full relative pb-16 font-sans">
      
      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setQuickViewProduct(null)} className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" />
          
          <div className="relative bg-white border border-[var(--border)] p-6 sm:p-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-up flex flex-col md:flex-row gap-8">
            <button onClick={() => setQuickViewProduct(null)} className="absolute top-4 right-4 text-[var(--brown)] hover:text-[var(--rose-gold)] transition-colors z-10">
              <X size={24} />
            </button>
            
            <div className="md:w-1/2 aspect-[4/5] bg-[var(--beige)]/30 rounded-xl overflow-hidden">
              <img src={quickViewProduct.img} alt={quickViewProduct.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="md:w-1/2 flex flex-col justify-center text-left">
              <div className="text-[10px] tracking-[0.2em] uppercase font-bold text-[var(--rose-gold)] mb-2">{quickViewProduct.category}</div>
              <h2 className="font-display text-3xl sm:text-4xl text-[var(--brown)] mb-4">{quickViewProduct.name}</h2>
              <div className="flex items-end gap-3 mb-6 border-b border-[var(--border)]/30 pb-6">
                <span className="text-2xl font-bold text-[var(--brown)]">₹{quickViewProduct.price}</span>
              </div>
              <p className="text-sm text-[var(--brown)]/80 leading-relaxed mb-8 font-serif italic">
                A stunning piece from our exclusive {quickViewProduct.category} collection. Designed for elegance and crafted with precision to elevate your everyday luxury.
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => { store.addToCart(quickViewProduct); setQuickViewProduct(null); store.setCartOpen(true); }}
                  className="w-full bg-[var(--rose-gold)] hover:bg-[var(--brown)] text-white py-4 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={16} /> ADD TO CART
                </button>
                <Link 
                  to={`/product/${quickViewProduct.id}`}
                  className="w-full bg-transparent border-2 border-[var(--brown)] text-[var(--brown)] hover:bg-[var(--brown)] hover:text-white py-3.5 text-xs font-bold uppercase tracking-widest transition-colors text-center"
                >
                  VIEW FULL DETAILS
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-Width Hero Slider */}
      <section className="w-full h-[250px] sm:h-[350px] lg:h-[400px] relative overflow-hidden">
        {promoImages.map((img, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${idx === currentPromoImage ? "opacity-100 z-10" : "opacity-0 z-0"}`}
          >
            <img 
              src={img} 
              alt={`Hero image ${idx + 1}`} 
              className="w-full h-full object-cover object-[center_30%]" 
            />
            {/* Dark overlay for better text contrast if needed, currently left transparent */}
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        ))}
        
        {/* Slider Dots */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-3">
          {promoImages.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrentPromoImage(idx)} 
              className={`h-2.5 rounded-full transition-all duration-300 ${idx === currentPromoImage ? "bg-[var(--brown)] w-8" : "bg-white/80 w-2.5 hover:bg-white"}`} 
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Subtitle (From Sketch 1) */}
      <section className="pt-10 pb-4 px-6 max-w-[1400px] mx-auto text-center">
        <h2 className="font-button tracking-widest text-[10px] sm:text-xs uppercase text-foreground/60 mb-6">
          Girly &nbsp;•&nbsp; trendy &nbsp;•&nbsp; Pinteresty.
        </h2>
      </section>

      {/* Categories (From Sketch 1) */}
      <section className="py-16 text-center max-w-[1400px] mx-auto px-6">
        <h3 className="font-display text-3xl mb-2">Shop the category</h3>
        <p className="font-button text-[10px] uppercase tracking-widest text-[var(--rose-gold)] font-bold mb-10">
          Explore the range of Jewells.
        </p>
        
        <div className="flex justify-center flex-wrap items-center gap-6 sm:gap-10">
          {CATEGORIES.map((cat, idx) => (
            <Link to="/collections" search={{ category: cat.label.includes("Necklace") ? "Necklaces" : cat.label }} key={idx} className="flex flex-col items-center gap-3 group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 border-2 border-[var(--border)] group-hover:border-[var(--rose-gold)] transition-colors duration-300">
                <img src={cat.img} alt={cat.label} className="w-full h-full rounded-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <span className="text-[10px] sm:text-xs font-button uppercase tracking-wider font-bold group-hover:text-[var(--rose-gold)]">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Middle Posters (From Sketch 2) */}
      <section className="py-8 bg-[var(--cream)] border-y border-[var(--border)]/35">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid md:grid-cols-2 gap-6">
          <div className="relative rounded-3xl overflow-hidden aspect-[1.8] group shadow-sm">
            <img src={editorial1} alt="Celeb" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1s]" />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-6 flex flex-col justify-end text-white">
              <span className="text-[9px] uppercase text-[var(--champagne)] font-bold">Celebrity Collabs</span>
              <h3 className="font-display text-2xl lg:text-3.5xl">Festive Temple Heritage</h3>
              <Link to="/collections" className="inline-block mt-4 bg-white text-black px-5 py-2.5 rounded-full text-[10px] font-bold uppercase w-max hover:bg-[var(--rose-gold)] hover:text-white transition-colors">Shop Collab</Link>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden aspect-[1.8] group shadow-sm">
            <img src={editorial2} alt="Staples" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1s]" />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-6 flex flex-col justify-end text-white">
              <span className="text-[9px] uppercase text-[var(--champagne)] font-bold">Everyday Staples</span>
              <h3 className="font-display text-2xl lg:text-3.5xl">Minimalist Gold Chokers</h3>
              <Link to="/collections" className="inline-block mt-4 bg-white text-black px-5 py-2.5 rounded-full text-[10px] font-bold uppercase w-max hover:bg-[var(--rose-gold)] hover:text-white transition-colors">Shop Minimalist</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Top Selling Collections (From Sketch 2) */}
      <section className="py-16 max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl sm:text-4xl">Top selling Collections</h2>
          <div className="w-8 h-px bg-[var(--rose-gold)] mx-auto mt-4" />
        </div>
        
        <div className="flex justify-center gap-4 sm:gap-8 border-b border-[var(--border)]/30 pb-4 mb-10 text-xs font-button font-bold tracking-widest uppercase">
          {["BEST SELLERS", "NEW ARRIVALS", "TRENDING NOW"].map(tab => (
            <button key={tab} onClick={() => setProductTab(tab)} className={`relative pb-4 transition-colors ${productTab === tab ? "text-[var(--rose-gold)]" : "text-[var(--foreground)]/60"}`}>
              {tab}
              {productTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--rose-gold)] rounded-full" />}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {tabbedProducts.map(p => {
            const isFav = store.wishlist.includes(p.id);
            return (
              <div key={p.id} className="group bg-[var(--cream)] rounded-2xl border border-[var(--border)]/40 p-3 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                <Link to={`/product/${p.id}`} className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[var(--beige)]/30 mb-4 border border-[var(--border)]/20 block">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" />
                  <span className="absolute top-2.5 left-2.5 bg-[var(--cream)]/90 backdrop-blur-xs px-2.5 py-0.5 text-[8px] uppercase font-bold text-[var(--rose-gold)] rounded-full">{p.tag}</span>
                  
                  {/* Heart / Wishlist (Sketch 3 requirement) */}
                  <button onClick={(e) => { e.preventDefault(); store.toggleWishlist(p.id); }} className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[var(--cream)]/90 flex justify-center items-center hover:bg-[var(--rose-gold)] transition-colors group/btn">
                    <Heart size={13} className={isFav ? "fill-[var(--rose-gold)] text-[var(--rose-gold)] group-hover/btn:fill-white group-hover/btn:text-white" : "text-black group-hover/btn:text-white"} />
                  </button>
                  
                  {/* Quick View Button */}
                  <button onClick={(e) => { e.preventDefault(); setQuickViewProduct(p); }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 shadow-sm flex justify-center items-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[var(--rose-gold)] hover:text-white text-[var(--brown)] scale-90 group-hover:scale-100">
                    <Eye size={20} />
                  </button>
                  
                  <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex gap-2">
                    <button onClick={(e) => { e.preventDefault(); store.addToCart(p); store.setCartOpen(true); }} className="flex-1 bg-white text-black border-2 border-black hover:bg-black hover:text-white text-[9px] uppercase py-2.5 rounded-lg font-bold transition-colors">
                      Add to cart
                    </button>
                    <button onClick={(e) => { 
                      e.preventDefault(); 
                      store.addToCart(p); 
                      store.setCartOpen(true); 
                      store.setCartOpen(true); 
                    }} className="flex-1 bg-[var(--rose-gold)] text-white border-2 border-[var(--rose-gold)] hover:bg-[var(--brown)] text-[9px] uppercase py-2.5 rounded-lg font-bold transition-colors">
                      Buy now
                    </button>
                  </div>
                </Link>
                <div>
                  <Link to={`/product/${p.id}`} className="font-display text-sm hover:text-[var(--rose-gold)] line-clamp-1">{p.name}</Link>
                  <div className="text-[9px] tracking-wider text-foreground/50 uppercase mt-1 font-bold">{p.category}</div>
                </div>
                 <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)]/20 pt-2.5">
                  <div className="flex gap-1.5 items-end">
                    <span className="text-sm font-bold text-[var(--rose-gold)]">₹{p.price}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All / Shop All Button */}
        <div className="mt-12 text-center">
          <Link to="/collections" className="inline-flex items-center gap-2 px-8 py-3.5 bg-transparent border-2 border-[var(--rose-gold)] text-[var(--rose-gold)] font-button text-xs uppercase font-bold tracking-widest hover:bg-[var(--rose-gold)] hover:text-white transition-all rounded-full group">
            Shop All Collections <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Recommended for You */}
      {recommendedProducts.length > 0 && (
        <section className="py-16 max-w-[1400px] mx-auto px-6 lg:px-10 bg-[var(--cream)]/30 rounded-3xl mb-16">
          <div className="text-center mb-8">
            <h2 className="font-display text-3xl sm:text-4xl">Recommended for You</h2>
            <div className="w-8 h-px bg-[var(--rose-gold)] mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {recommendedProducts.map(p => {
              const isFav = store.wishlist.includes(p.id);
              return (
                <div key={p.id} className="group bg-white rounded-2xl border border-[var(--border)]/40 p-3 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                  <Link to={`/product/${p.id}`} className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[var(--beige)]/30 mb-4 border border-[var(--border)]/20 block">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" />
                    
                    {/* Heart / Wishlist */}
                    <button onClick={(e) => { e.preventDefault(); store.toggleWishlist(p.id); }} className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[var(--cream)]/90 flex justify-center items-center hover:bg-[var(--rose-gold)] transition-colors group/btn">
                      <Heart size={13} className={isFav ? "fill-[var(--rose-gold)] text-[var(--rose-gold)] group-hover/btn:fill-white group-hover/btn:text-white" : "text-black group-hover/btn:text-white"} />
                    </button>
                    
                    <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex gap-2">
                      <button onClick={(e) => { e.preventDefault(); store.addToCart(p); store.setCartOpen(true); }} className="flex-1 bg-white text-black border-2 border-black hover:bg-black hover:text-white text-[9px] uppercase py-2.5 rounded-lg font-bold transition-colors">
                        Add to cart
                      </button>
                    </div>
                  </Link>
                  <div>
                    <Link to={`/product/${p.id}`} className="font-display text-sm hover:text-[var(--rose-gold)] line-clamp-1">{p.name}</Link>
                    <div className="text-[9px] tracking-wider text-foreground/50 uppercase mt-1 font-bold">{p.category}</div>
                  </div>
                   <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)]/20 pt-2.5">
                    <div className="flex gap-1.5 items-end">
                      <span className="text-sm font-bold text-[var(--rose-gold)]">₹{p.price}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Love & Reviews from CX (From Sketch 2) */}
      <section className="bg-[var(--cream)] border-y border-[var(--border)]/35 py-16 text-center">
        <h3 className="font-display text-3xl sm:text-4xl mb-4">Love & Reviews from CX</h3>
        <div className="flex justify-center gap-1 mb-10 text-[var(--rose-gold)]">
          <Star size={24} className="fill-[var(--rose-gold)]" />
          <Star size={24} className="fill-[var(--rose-gold)]" />
          <Star size={24} className="fill-[var(--rose-gold)]" />
          <Star size={24} className="fill-[var(--rose-gold)]" />
          <Star size={24} className="fill-[var(--rose-gold)]" />
        </div>
        
        <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-6 px-6">
          {[
            { text: "Absolutely stunning! The packaging was luxurious and the earrings are perfect.", name: "Priya K." },
            { text: "Fast shipping and great customer service. Will buy again for sure.", name: "Neha S." },
            { text: "The quality is exactly as shown. Love my new choker set!", name: "Anjali M." },
          ].map((rev, i) => (
            <div key={i} className="bg-white border border-[var(--border)]/30 rounded-2xl p-6 text-left shadow-sm">
              <div className="flex text-[var(--rose-gold)] mb-3">
                <Star size={12} className="fill-[var(--rose-gold)]" /><Star size={12} className="fill-[var(--rose-gold)]" /><Star size={12} className="fill-[var(--rose-gold)]" /><Star size={12} className="fill-[var(--rose-gold)]" /><Star size={12} className="fill-[var(--rose-gold)]" />
              </div>
              <p className="text-xs font-serif italic text-foreground/80 leading-relaxed mb-4">"{rev.text}"</p>
              <p className="text-[10px] font-bold uppercase tracking-wider">— {rev.name}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
