import { Plus, Star } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
  unit: string;
  inStock: boolean;
}

const ProductCard = ({ id, name, price, originalPrice, image, rating, unit, inStock }: ProductCardProps) => {
  const { addItem } = useCart();
  const discount = Math.round(((originalPrice - price) / originalPrice) * 100);

  return (
    <div className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-soft hover:border-primary/20 transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-square bg-secondary/50 flex items-center justify-center">
        <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{image}</span>
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-lg">{discount}% OFF</span>
        )}
        {!inStock && (
          <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
            <span className="text-sm font-medium text-muted-foreground bg-background px-3 py-1 rounded-full">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs text-muted-foreground mb-1">{unit}</p>
        <h3 className="text-sm font-medium text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">{name}</h3>
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3.5 h-3.5 text-accent fill-current" />
          <span className="text-xs font-medium text-foreground">{rating}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-foreground">₹{price}</span>
            {discount > 0 && <span className="text-xs text-muted-foreground line-through">₹{originalPrice}</span>}
          </div>
          <button
            onClick={() => inStock && addItem({ id, name, price, image, unit })}
            disabled={!inStock}
            className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
