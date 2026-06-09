import { Store, Leaf, Zap, Heart } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Store,
      title: "Direct from Local Shops",
      description: "No warehouses, no middlemen. Your order goes straight from trusted neighborhood stores to your door.",
      highlight: "Community First",
    },
    {
      icon: Leaf,
      title: "Fresher Products",
      description: "Short supply chain means maximum freshness. Get products as fresh as if you picked them yourself.",
      highlight: "Peak Freshness",
    },
    {
      icon: Zap,
      title: "Lightning Fast Delivery",
      description: "Hyperlocal means hyper-fast. Our delivery partners are always nearby, ready to bring your order in minutes.",
      highlight: "Under 15 mins",
    },
    {
      icon: Heart,
      title: "Support Small Business",
      description: "Every order helps local entrepreneurs thrive. Be part of a movement that strengthens your community.",
      highlight: "Local Impact",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why Grocefy?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Benefits That <span className="text-primary">Matter</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We're not just another delivery app. We're building a better way to shop that benefits everyone.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-background rounded-3xl border border-border p-8 hover:shadow-soft hover:border-primary/20 transition-all duration-300 overflow-hidden"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative flex gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                    <benefit.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  {/* Highlight Tag */}
                  <span className="inline-block px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium mb-3">
                    {benefit.highlight}
                  </span>

                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
