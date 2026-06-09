import { CheckCircle, Clock, ChefHat, Truck, Package, MapPin, Phone, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const OrderTracking = () => {
  const steps = [
    { icon: CheckCircle, label: "Order Placed", time: "2:30 PM", done: true },
    { icon: Clock, label: "Accepted", time: "2:32 PM", done: true },
    { icon: ChefHat, label: "Preparing", time: "2:35 PM", done: true },
    { icon: Truck, label: "Out for Delivery", time: "2:45 PM", done: false, active: true },
    { icon: Package, label: "Delivered", time: "--", done: false },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-background border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <Link to="/" className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft className="w-5 h-5" /></Link>
          <h1 className="text-lg font-semibold text-foreground">Order Tracking</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-6 max-w-2xl">
        {/* Order ID */}
        <div className="bg-card rounded-2xl border border-border p-5 mb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-foreground">Order #ORD004</h2>
            <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">In Progress</span>
          </div>
          <p className="text-sm text-muted-foreground">Estimated delivery: 15 mins</p>
        </div>

        {/* Timeline */}
        <div className="bg-card rounded-2xl border border-border p-5 mb-6">
          <h3 className="font-semibold text-foreground mb-6">Order Status</h3>
          <div className="space-y-0">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.done ? "bg-primary text-primary-foreground" : step.active ? "bg-accent text-accent-foreground animate-pulse" : "bg-muted text-muted-foreground"}`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`w-0.5 h-8 my-1 ${step.done ? "bg-primary" : "bg-border"}`} />
                  )}
                </div>
                <div className="pb-6">
                  <p className={`text-sm font-medium ${step.done || step.active ? "text-foreground" : "text-muted-foreground"}`}>{step.label}</p>
                  <p className="text-xs text-muted-foreground">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden mb-6">
          <div className="h-48 bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Live map tracking coming soon</p>
            </div>
          </div>
        </div>

        {/* Delivery Partner */}
        <div className="bg-card rounded-2xl border border-border p-5 mb-6">
          <h3 className="font-semibold text-foreground mb-3">Delivery Partner</h3>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">RK</div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Rajesh Kumar</p>
              <p className="text-xs text-muted-foreground">On the way • 2 min away</p>
            </div>
            <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary" />
            </button>
          </div>
        </div>

        <Link to="/">
          <Button variant="outline" className="w-full rounded-xl">Back to Home</Button>
        </Link>
      </div>
    </div>
  );
};

export default OrderTracking;
