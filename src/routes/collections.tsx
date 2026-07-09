import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import { useStore } from "@/lib/store";
import { CATEGORIES } from "@/lib/data";
import { Heart, Search, Filter } from "lucide-react";

export const Route = createFileRoute("/collections")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      category: (search.category as string) || undefined,
      search: (search.search as string) || undefined
    };
  },
  component: Collections,
});

function Collections() {
  const store = useStore();
  const searchParams = Route.useSearch<{ category?: string; search?: string }>();
  const navigate = useNavigate();
  
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.category || "All");
  const [sortOrder, setSortOrder] = useState<string>("featured");
  const [searchVal, setSearchVal] = useState(searchParams.search || "");

  useEffect(() => {
    setSelectedCategory(searchParams.category || "All");
  }, [searchParams.category]);

  useEffect(() => {
    setSearchVal(searchParams.search || "");
  }, [searchParams.search]);

  const filteredProducts = useMemo(() => {
    let result = store.products;
    if (selectedCategory !== "All") {
      result = result.filter(p => p.category === selectedCategory);
    }

    const query = (searchParams.search || "").trim().toLowerCase();
    if (query) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query) ||
        (p.description && p.description.toLowerCase().includes(query))
      );
    }
    
    if (sortOrder === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }
    
    return result;
  }, [selectedCategory, sortOrder, searchParams.search, store.products]);

  return (
    <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-10 w-full flex flex-col md:flex-row gap-10">
      
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 flex-shrink-0 space-y-8">
        <div>
          <h3 className="font-button text-xs tracking-widest uppercase font-bold mb-4 flex items-center gap-2 border-b border-[var(--border)]/40 pb-2">
            <Filter size={14} /> Filters
          </h3>
          <div className="space-y-3">
            <h4 className="font-bold text-[10px] uppercase text-foreground/50 tracking-wider">Categories</h4>
            <div className="space-y-2 text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" name="category" value="All" 
                  checked={selectedCategory === "All"}
                  onChange={() => { setSelectedCategory("All"); navigate({ to: "/collections", search: { category: "All" } }); }}
                  className="text-[var(--rose-gold)] focus:ring-[var(--rose-gold)]"
                />
                All Jewelry
              </label>
              {CATEGORIES.map(cat => {
                let catVal = cat.label.includes("Necklace") || cat.label.includes("Bridal") ? "Necklaces" : cat.label;
                return (
                  <label key={cat.label} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" name="category" value={catVal} 
                      checked={selectedCategory === catVal}
                      onChange={() => { setSelectedCategory(catVal); navigate({ to: "/collections", search: { category: catVal } }); }}
                      className="text-[var(--rose-gold)] focus:ring-[var(--rose-gold)]"
                    />
                    {cat.label}
                  </label>
                )
              })}
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-[10px] uppercase text-foreground/50 tracking-wider mb-3">Search</h4>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/45" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchVal}
              onChange={(e) => {
                setSearchVal(e.target.value);
                navigate({ to: "/collections", search: { ...searchParams, search: e.target.value || undefined } });
              }}
              className="pl-9 pr-4 py-2.5 w-full text-[11px] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--rose-gold)] bg-transparent placeholder:text-foreground/30 font-sans"
            />
          </div>
        </div>

        <div>
          <h4 className="font-bold text-[10px] uppercase text-foreground/50 tracking-wider mb-3">Sort By</h4>
          <select 
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full border border-[var(--border)] bg-[var(--cream)] rounded-lg p-2 text-xs font-button uppercase focus:ring-[var(--rose-gold)] focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </aside>

      {/* Main Grid */}
      <main className="flex-1">
        <div className="mb-6">
          <h1 className="font-display text-4xl">{selectedCategory === "All" ? "All Jewelry" : selectedCategory}</h1>
          <p className="text-xs text-foreground/60 mt-2">{filteredProducts.length} products found</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map(p => {
            const isFav = store.wishlist.includes(p.id);
            return (
              <div key={p.id} className="group bg-[var(--cream)] rounded-2xl border border-[var(--border)]/40 p-3 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                <Link to={`/product/${p.id}`} className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[var(--beige)]/30 mb-4 border border-[var(--border)]/20 block">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" />
                  <span className="absolute top-2.5 left-2.5 bg-[var(--cream)]/90 backdrop-blur-xs px-2.5 py-0.5 text-[8px] uppercase font-bold text-[var(--rose-gold)] rounded-full">{p.tag}</span>
                  
                  <button onClick={(e) => { e.preventDefault(); store.toggleWishlist(p.id); }} className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[var(--cream)]/90 flex justify-center items-center">
                    <Heart size={13} className={isFav ? "fill-[var(--rose-gold)] text-[var(--rose-gold)]" : "text-black"} />
                  </button>
                  
                  <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button onClick={(e) => { e.preventDefault(); store.addToCart(p); store.setCartOpen(true); }} className="w-full bg-[var(--rose-gold)] hover:bg-[var(--brown)] text-white text-[9px] uppercase py-2.5 rounded-lg font-bold">
                      Quick Add
                    </button>
                  </div>
                </Link>
                <div>
                  <Link to={`/product/${p.id}`} className="font-display text-sm hover:text-[var(--rose-gold)] line-clamp-1">{p.name}</Link>
                  <div className="text-[9px] tracking-wider text-foreground/50 uppercase mt-1 font-bold">{p.category}</div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)]/20 pt-2.5">
                  <span className="text-sm font-bold text-[var(--rose-gold)]">₹{p.price}</span>
                </div>
              </div>
            );
          })}
        </div>

         {filteredProducts.length === 0 && (
          <div className="py-20 text-center bg-[var(--cream)] rounded-2xl border border-dashed mt-6">
            <Search className="mx-auto text-foreground/20 mb-4" size={32} />
            <p className="text-sm text-foreground/60">No products found matching your filters.</p>
          </div>
        )}
      </main>
    </div>
  );
}
