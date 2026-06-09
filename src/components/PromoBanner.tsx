import { promoBanners } from "@/data/dummyData";

const PromoBanner = () => {
  return (
    <section className="py-6 md:py-10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {promoBanners.map((banner) => (
            <div
              key={banner.id}
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${banner.color} p-6 text-white cursor-pointer group hover:shadow-lg transition-shadow`}
            >
              <div className="relative z-10">
                <p className="text-sm font-medium opacity-90 mb-1">{banner.subtitle}</p>
                <h3 className="text-xl font-bold">{banner.title}</h3>
              </div>
              <span className="absolute right-4 bottom-2 text-6xl opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-300">
                {banner.emoji}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
