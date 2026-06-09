import { Star, Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface RestaurantCardProps {
  id: number;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  tags: string[];
  isVeg: boolean;
  priceRange: string;
}

const RestaurantCard = ({ name, image, rating, deliveryTime, tags, isVeg, priceRange }: RestaurantCardProps) => {
  return (
    <Link to="/browse" className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-soft hover:border-primary/20 transition-all duration-300 block">
      {/* Image */}
      <div className="relative h-36 bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
        <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{image}</span>
        {isVeg && (
          <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-lg">Pure Veg</span>
        )}
        <span className="absolute top-2 right-2 bg-background/90 backdrop-blur text-foreground text-xs font-medium px-2 py-1 rounded-lg">{priceRange}</span>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{name}</h3>
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-accent fill-current" />
            <span className="text-sm font-medium text-foreground">{rating}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span className="text-xs">{deliveryTime}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{tag}</span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
