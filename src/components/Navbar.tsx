import { useState } from "react";
import { Menu, X, MapPin, ChevronDown, ShoppingBag, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems, setIsOpen: setCartOpen } = useCart();
  const location = useLocation();

  const hideOn = ["/login", "/signup", "/forgot-password"];
  if (hideOn.includes(location.pathname)) return null;

  const navLinks = [
    { name: "Browse", href: "/browse" },
    { name: "Orders", href: "/orders" },
    { name: "Addresses", href: "/addresses" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <nav className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="text-primary-foreground font-bold text-lg">G</span>
            </div>
            <span className="text-xl font-bold text-foreground">Grocefy</span>
          </Link>

          {/* Location (Desktop) */}
          <button className="hidden md:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-full border border-border hover:border-primary/30">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="max-w-[160px] truncate">Koramangala, Bangalore</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium transition-colors ${location.pathname === link.href ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/browse" className="p-2 rounded-xl hover:bg-muted transition-colors">
              <Search className="w-5 h-5 text-muted-foreground" />
            </Link>
            <button onClick={() => setCartOpen(true)} className="relative p-2 rounded-xl hover:bg-muted transition-colors">
              <ShoppingBag className="w-5 h-5 text-muted-foreground" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center min-w-[18px] h-[18px]">
                  {totalItems}
                </span>
              )}
            </button>
            <Link to="/login">
              <Button size="sm" className="rounded-full px-5">Sign In</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button onClick={() => setCartOpen(true)} className="relative p-2">
              <ShoppingBag className="w-5 h-5 text-foreground" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button className="p-2 text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col gap-2">
              <button className="flex items-center gap-2 text-sm text-muted-foreground py-2">
                <MapPin className="w-4 h-4 text-primary" />
                Koramangala, Bangalore
                <ChevronDown className="w-3 h-3" />
              </button>
              {navLinks.map((link) => (
                <Link key={link.name} to={link.href} className="text-base font-medium text-muted-foreground hover:text-foreground py-2" onClick={() => setIsOpen(false)}>
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-border/50">
                <Link to="/login" onClick={() => setIsOpen(false)}>
                  <Button className="w-full rounded-full">Sign In</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
