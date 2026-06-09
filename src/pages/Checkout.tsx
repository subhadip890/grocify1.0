import { useState } from "react";
import { MapPin, Plus, CreditCard, Banknote, Smartphone, ChevronRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { savedAddresses } from "@/data/dummyData";
import { Link, useNavigate } from "react-router-dom";

const Checkout = () => {
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();
  const [selectedAddress, setSelectedAddress] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [showNewAddress, setShowNewAddress] = useState(false);
  const navigate = useNavigate();

  const paymentOptions = [
    { id: "upi", label: "UPI", icon: Smartphone, desc: "GPay, PhonePe, Paytm" },
    { id: "card", label: "Credit/Debit Card", icon: CreditCard, desc: "Visa, Mastercard" },
    { id: "cod", label: "Cash on Delivery", icon: Banknote, desc: "Pay when delivered" },
  ];

  const handlePlaceOrder = () => {
    clearCart();
    navigate("/order-tracking");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-4">Add items to proceed to checkout</p>
          <Link to="/"><Button className="rounded-xl">Browse Products</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-background border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <Link to="/" className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft className="w-5 h-5" /></Link>
          <h1 className="text-lg font-semibold text-foreground">Checkout</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left */}
          <div className="lg:col-span-2 space-y-6">
            {/* Address */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Delivery Address</h2>
                <button onClick={() => setShowNewAddress(!showNewAddress)} className="text-sm text-primary font-medium flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Add New
                </button>
              </div>

              {showNewAddress && (
                <div className="mb-4 p-4 bg-muted/30 rounded-xl space-y-3">
                  <Input placeholder="Full Address" className="rounded-xl" />
                  <div className="flex gap-3">
                    <Input placeholder="City" className="rounded-xl" />
                    <Input placeholder="Pincode" className="rounded-xl" />
                  </div>
                  <Button size="sm" className="rounded-xl">Save Address</Button>
                </div>
              )}

              <div className="space-y-2">
                {savedAddresses.map((addr) => (
                  <label key={addr.id} className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${selectedAddress === addr.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}>
                    <input type="radio" name="address" checked={selectedAddress === addr.id} onChange={() => setSelectedAddress(addr.id)} className="mt-1" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{addr.type}</p>
                      <p className="text-xs text-muted-foreground">{addr.address}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Payment */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2"><CreditCard className="w-4 h-4 text-primary" /> Payment Method</h2>
              <div className="space-y-2">
                {paymentOptions.map((opt) => (
                  <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${paymentMethod === opt.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}>
                    <input type="radio" name="payment" checked={paymentMethod === opt.id} onChange={() => setPaymentMethod(opt.id)} />
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                      <opt.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{opt.label}</p>
                      <p className="text-xs text-muted-foreground">{opt.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl border border-border p-5 sticky top-20">
              <h2 className="font-semibold text-foreground mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <span className="text-xl">{item.image}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">x{item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium text-foreground">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between text-muted-foreground"><span>Delivery</span><span>{deliveryFee === 0 ? <span className="text-primary">FREE</span> : `₹${deliveryFee}`}</span></div>
                <div className="flex justify-between text-foreground font-semibold text-base pt-2 border-t border-border"><span>Total</span><span>₹{total}</span></div>
              </div>
              <Button className="w-full h-12 rounded-xl text-base mt-4" onClick={handlePlaceOrder}>Place Order</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
