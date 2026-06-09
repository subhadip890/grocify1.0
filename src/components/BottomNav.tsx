import { Home, Search, ShoppingBag, ClipboardList, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";

const BottomNav = () => {
  const location = useLocation();
  const { totalItems, setIsOpen } = useCart();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Search, label: "Browse", path: "/browse" },
    { icon: ShoppingBag, label: "Cart", path: "#cart" },
    { icon: ClipboardList, label: "Orders", path: "/orders" },
    { icon: User, label: "Account", path: "/login" },
  ];

  // Don't show on auth pages
  const hideOn = ["/login", "/signup", "/forgot-password"];
  if (hideOn.includes(location.pathname)) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-lg border-t border-border z-40 pb-safe">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const isCart = item.path === "#cart";

          if (isCart) {
            return (
              <button key={item.label} onClick={() => setIsOpen(true)} className="flex flex-col items-center gap-0.5 py-1 px-3 relative">
                <item.icon className="w-5 h-5 text-muted-foreground" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 right-1 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
                <span className="text-[10px] text-muted-foreground">{item.label}</span>
              </button>
            );
          }

          return (
            <Link key={item.label} to={item.path} className="flex flex-col items-center gap-0.5 py-1 px-3">
              <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-[10px] ${isActive ? "text-primary font-semibold" : "text-muted-foreground"}`}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
