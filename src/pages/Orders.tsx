import { orderHistory } from "@/data/dummyData";
import { Package, ChevronRight, RotateCcw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";

const Orders = () => {
  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <main className="pt-20 pb-24 md:pb-12">
        <div className="container mx-auto px-4 sm:px-6 max-w-2xl">
          <h1 className="text-2xl font-bold text-foreground mb-6">My Orders</h1>

          <div className="space-y-4">
            {orderHistory.map((order) => (
              <div key={order.id} className="bg-card rounded-2xl border border-border p-5 hover:shadow-soft transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Package className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">{order.id}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{order.date} • {order.store}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{order.status}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {order.items.map((item) => (
                    <span key={item} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{item}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <span className="font-semibold text-foreground">₹{order.total}</span>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="rounded-full text-xs gap-1">
                      <RotateCcw className="w-3 h-3" /> Reorder
                    </Button>
                    <Link to="/order-tracking">
                      <Button variant="ghost" size="sm" className="rounded-full text-xs gap-1">
                        Details <ChevronRight className="w-3 h-3" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
};

export default Orders;
