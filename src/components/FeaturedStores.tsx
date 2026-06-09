import { featuredStores } from "@/data/dummyData";
import { Star, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedStores = () => {
  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Featured Stores</h2>
          <Link to="/browse" className="text-sm font-medium text-primary hover:underline">View All</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredStores.map((store) => (
            <div key={store.id} className="group bg-card rounded-2xl border border-border p-5 hover:shadow-soft hover:border-primary/20 transition-all duration-300 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform">{store.image}</div>
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{store.name}</h3>
              <div className="flex items-center gap-3 mb-2 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-accent fill-current" />
                  <span className="font-medium text-foreground">{store.rating}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-xs">{store.distance}</span>
                </div>
                <div className="flex items-center gap-1 text-primary">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="text-xs font-medium">{store.deliveryTime}</span>
                </div>
              </div>
              <div className="flex gap-1.5">
                {store.categories.map((c) => (
                  <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{c}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedStores;
