import { ArrowRight, Clock, Store, Leaf, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const trustBadges = [
    { icon: Clock, text: "10-min Delivery" },
    { icon: Leaf, text: "Fresh Products" },
    { icon: Store, text: "500+ Stores" },
  ];

  return (
    <section className="relative pt-16 pb-8 md:pt-24 md:pb-16 overflow-hidden gradient-hero">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 py-8 md:py-16">
          <div className="flex-1 text-center lg:text-left max-w-2xl lg:max-w-none">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Now delivering in your area
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Groceries & Food,{" "}
              <span className="text-primary">Delivered Fast</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Order from local stores & restaurants near you. Fresh groceries, delicious food — at your doorstep in minutes.
            </p>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search for groceries, food, restaurants..."
                  className="w-full h-12 pl-12 pr-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
              <Link to="/browse">
                <Button size="lg" className="h-12 px-6 rounded-xl w-full sm:w-auto">
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: "0.4s" }}>
              {trustBadges.map((badge, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border shadow-soft">
                  <badge.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side floating cards */}
          <div className="flex-1 relative hidden lg:block animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative w-full max-w-lg mx-auto aspect-square">
              <div className="absolute top-4 right-4 w-48 bg-background rounded-2xl shadow-soft p-4 animate-float z-10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-xl">🏪</div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Fresh Mart</p>
                    <p className="text-xs text-muted-foreground">0.3 km • 8 min</p>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-16 left-0 w-44 bg-background rounded-2xl shadow-soft p-4 animate-float z-10" style={{ animationDelay: "0.5s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-lg">🍕</div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Pizza Place</p>
                    <p className="text-xs text-muted-foreground">20-30 min</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-primary/10 flex items-center justify-center animate-float" style={{ animationDelay: "1s" }}>
                <div className="text-center">
                  <span className="text-6xl">🛒</span>
                  <p className="text-sm font-semibold text-foreground mt-2">Shop Local</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
