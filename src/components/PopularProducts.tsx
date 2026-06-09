import { products } from "@/data/dummyData";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";

const PopularProducts = () => {
  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Popular Products</h2>
          <Link to="/browse" className="text-sm font-medium text-primary hover:underline">View All</Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {products.slice(0, 6).map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;
