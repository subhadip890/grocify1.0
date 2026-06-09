import { restaurants } from "@/data/dummyData";
import RestaurantCard from "./RestaurantCard";
import { Link } from "react-router-dom";

const TopRestaurants = () => {
  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Top Restaurants Near You</h2>
          <Link to="/browse" className="text-sm font-medium text-primary hover:underline">View All</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {restaurants.slice(0, 3).map((r) => (
            <RestaurantCard key={r.id} {...r} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopRestaurants;
