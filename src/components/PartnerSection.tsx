import { TrendingUp, Users, Globe, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PartnerSection = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Grow Your Business",
      description: "Reach more customers in your area without any upfront costs.",
    },
    {
      icon: Users,
      title: "Easy Onboarding",
      description: "Get started in minutes with our simple partner registration process.",
    },
    {
      icon: Globe,
      title: "Digital Presence",
      description: "Join the digital economy and showcase your products online.",
    },
  ];

  return (
    <section id="partner" className="py-16 md:py-24 bg-primary text-primary-foreground overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-6">
              For Store Owners
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Grow Your Store with Grocefy
            </h2>

            <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg mx-auto lg:mx-0">
              Join thousands of local store owners who are reaching more customers and growing their business with Grocefy.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-primary-foreground mb-1">{benefit.title}</h3>
                    <p className="text-sm text-primary-foreground/70">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button size="lg" variant="secondary" className="rounded-full px-8 group">
              Become a Partner
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Stats */}
          <div className="flex-1">
            <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
              {[
                { number: "500+", label: "Partner Stores" },
                { number: "50K+", label: "Daily Orders" },
                { number: "25+", label: "Cities" },
                { number: "98%", label: "Partner Satisfaction" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-primary-foreground/10 backdrop-blur rounded-2xl p-6 text-center"
                >
                  <p className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
                    {stat.number}
                  </p>
                  <p className="text-sm text-primary-foreground/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
