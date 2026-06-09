import { useState } from "react";
import { Search, SlidersHorizontal, X, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, restaurants } from "@/data/dummyData";
import ProductCard from "@/components/ProductCard";
import RestaurantCard from "@/components/RestaurantCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";

const Browse = () => {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"products" | "restaurants">("products");
  const [showFilters, setShowFilters] = useState(false);
  const [priceFilter, setPriceFilter] = useState<string>("");
  const [ratingFilter, setRatingFilter] = useState<number>(0);
  const [vegOnly, setVegOnly] = useState(false);

  const filteredProducts = products.filter((p) => {
    if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (ratingFilter && p.rating < ratingFilter) return false;
    if (priceFilter === "low" && p.price > 50) return false;
    if (priceFilter === "mid" && (p.price < 50 || p.price > 150)) return false;
    if (priceFilter === "high" && p.price < 150) return false;
    return true;
  });

  const filteredRestaurants = restaurants.filter((r) => {
    if (query && !r.name.toLowerCase().includes(query.toLowerCase())) return false;
    if (ratingFilter && r.rating < ratingFilter) return false;
    if (vegOnly && !r.isVeg) return false;
    return true;
  });

  const clearFilters = () => { setPriceFilter(""); setRatingFilter(0); setVegOnly(false); };

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-3">Price Range</h4>
        <div className="flex flex-wrap gap-2">
          {[{ label: "Under ₹50", value: "low" }, { label: "₹50–₹150", value: "mid" }, { label: "₹150+", value: "high" }].map((p) => (
            <button key={p.value} onClick={() => setPriceFilter(priceFilter === p.value ? "" : p.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${priceFilter === p.value ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-3">Rating</h4>
        <div className="flex gap-2">
          {[4, 4.5].map((r) => (
            <button key={r} onClick={() => setRatingFilter(ratingFilter === r ? 0 : r)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${ratingFilter === r ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
              <Star className="w-3 h-3 fill-current" /> {r}+
            </button>
          ))}
        </div>
      </div>
      {tab === "restaurants" && (
        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="rounded border-border" />
            <span className="text-sm text-foreground">Veg Only</span>
          </label>
        </div>
      )}
      <Button variant="outline" size="sm" className="rounded-full" onClick={clearFilters}>Clear Filters</Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 pb-24 md:pb-12">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Search */}
          <div className="flex gap-3 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} type="text" placeholder="Search products & restaurants..."
                className="w-full h-12 pl-12 pr-4 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              className={`h-12 w-12 rounded-xl border flex items-center justify-center transition-colors ${showFilters ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {(["products", "restaurants"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${tab === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
                {t === "products" ? "Products" : "Restaurants"}
              </button>
            ))}
          </div>

          <div className="flex gap-8">
            {/* Desktop Filters */}
            {showFilters && (
              <aside className="hidden md:block w-56 flex-shrink-0">
                <div className="sticky top-24 bg-card rounded-2xl border border-border p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground">Filters</h3>
                    <button onClick={() => setShowFilters(false)}><X className="w-4 h-4 text-muted-foreground" /></button>
                  </div>
                  <FilterContent />
                </div>
              </aside>
            )}

            {/* Results */}
            <div className="flex-1">
              {tab === "products" ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                  {filteredProducts.map((p) => <ProductCard key={p.id} {...p} />)}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredRestaurants.map((r) => <RestaurantCard key={r.id} {...r} />)}
                </div>
              )}
              {((tab === "products" && filteredProducts.length === 0) || (tab === "restaurants" && filteredRestaurants.length === 0)) && (
                <div className="text-center py-16">
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">No results found</h3>
                  <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Filter Bottom Sheet */}
        {showFilters && (
          <div className="md:hidden fixed inset-0 z-50">
            <div className="absolute inset-0 bg-foreground/40" onClick={() => setShowFilters(false)} />
            <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-2xl border-t border-border p-6 animate-fade-in">
              <div className="w-12 h-1.5 rounded-full bg-muted mx-auto mb-4" />
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Filters</h3>
                <button onClick={() => setShowFilters(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
              </div>
              <FilterContent />
              <Button className="w-full mt-4 rounded-xl" onClick={() => setShowFilters(false)}>Apply Filters</Button>
            </div>
          </div>
        )}
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Browse;
