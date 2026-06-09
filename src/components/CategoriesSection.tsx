import { categories } from "@/data/dummyData";
import { Link } from "react-router-dom";

const CategoriesSection = () => {
  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Shop by Category</h2>
          <Link to="/browse" className="text-sm font-medium text-primary hover:underline">View All</Link>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-10 gap-3 md:gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to="/browse"
              className="group flex flex-col items-center p-3 md:p-4 bg-card rounded-2xl border border-border hover:shadow-soft hover:border-primary/20 cursor-pointer transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl mb-2 group-hover:scale-110 transition-transform">{cat.icon}</div>
              <span className="text-[11px] md:text-xs font-medium text-foreground text-center leading-tight group-hover:text-primary transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
