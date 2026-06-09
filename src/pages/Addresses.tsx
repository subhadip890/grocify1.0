import { useState } from "react";
import { MapPin, Plus, Edit2, Trash2, Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { savedAddresses as initialAddresses } from "@/data/dummyData";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";

const Addresses = () => {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [showAdd, setShowAdd] = useState(false);

  const setDefault = (id: number) => {
    setAddresses(addresses.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const deleteAddress = (id: number) => {
    setAddresses(addresses.filter((a) => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <main className="pt-20 pb-24 md:pb-12">
        <div className="container mx-auto px-4 sm:px-6 max-w-2xl">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-foreground">Saved Addresses</h1>
            <Button size="sm" className="rounded-full gap-1" onClick={() => setShowAdd(!showAdd)}>
              <Plus className="w-4 h-4" /> Add New
            </Button>
          </div>

          {showAdd && (
            <div className="bg-card rounded-2xl border border-border p-5 mb-4">
              <h3 className="font-semibold text-foreground mb-3">New Address</h3>
              <div className="space-y-3">
                <Input placeholder="Address Label (e.g., Home, Work)" className="rounded-xl" />
                <Input placeholder="Full Address" className="rounded-xl" />
                <div className="flex gap-3">
                  <Input placeholder="City" className="rounded-xl" />
                  <Input placeholder="Pincode" className="rounded-xl" />
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="rounded-xl">Save</Button>
                  <Button size="sm" variant="outline" className="rounded-xl" onClick={() => setShowAdd(false)}>Cancel</Button>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {addresses.map((addr) => (
              <div key={addr.id} className="bg-card rounded-2xl border border-border p-5 hover:shadow-soft transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{addr.type}</h3>
                      {addr.isDefault && (
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-semibold">Default</span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{addr.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                  {!addr.isDefault && (
                    <Button variant="ghost" size="sm" className="rounded-full text-xs gap-1" onClick={() => setDefault(addr.id)}>
                      <Check className="w-3 h-3" /> Set Default
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" className="rounded-full text-xs gap-1"><Edit2 className="w-3 h-3" /> Edit</Button>
                  <Button variant="ghost" size="sm" className="rounded-full text-xs gap-1 text-destructive hover:text-destructive" onClick={() => deleteAddress(addr.id)}>
                    <Trash2 className="w-3 h-3" /> Delete
                  </Button>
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

export default Addresses;
