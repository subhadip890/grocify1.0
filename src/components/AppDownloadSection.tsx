import { Smartphone, Bell, Gift, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const AppDownloadSection = () => {
  const features = [
    { icon: Smartphone, text: "Easy ordering on the go" },
    { icon: Bell, text: "Real-time order tracking" },
    { icon: Gift, text: "Exclusive app-only offers" },
    { icon: MapPin, text: "Save multiple addresses" },
  ];

  return (
    <section id="download" className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Phone Mockup */}
          <div className="flex-1 relative">
            <div className="relative w-64 sm:w-80 mx-auto">
              {/* Phone Frame */}
              <div className="relative bg-foreground rounded-[3rem] p-3 shadow-2xl">
                <div className="bg-background rounded-[2.5rem] overflow-hidden">
                  {/* Status Bar */}
                  <div className="bg-primary px-6 py-4">
                    <div className="flex items-center justify-between">
                      <span className="text-primary-foreground font-bold text-lg">Grocefy</span>
                      <div className="flex gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary-foreground/50" />
                        <div className="w-2 h-2 rounded-full bg-primary-foreground/50" />
                        <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                      </div>
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="p-6 space-y-4">
                    <div className="bg-secondary rounded-xl p-4">
                      <p className="text-xs text-muted-foreground mb-1">Delivering to</p>
                      <p className="font-semibold text-foreground text-sm">Home • Koramangala</p>
                    </div>

                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-foreground">Nearby Stores</p>
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-lg">
                            🏪
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground">Fresh Mart</p>
                            <p className="text-xs text-muted-foreground">8-12 min • 0.3 km</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Nav */}
                  <div className="border-t border-border px-6 py-4 flex justify-around">
                    <div className="w-6 h-6 rounded-full bg-primary" />
                    <div className="w-6 h-6 rounded-full bg-muted" />
                    <div className="w-6 h-6 rounded-full bg-muted" />
                    <div className="w-6 h-6 rounded-full bg-muted" />
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-lg animate-float">
                Coming Soon!
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6">
              Mobile App
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Get the <span className="text-primary">Grocefy</span> App
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
              Download our app for the best experience. Order on the go, track your delivery in real-time, and unlock exclusive offers.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8 max-w-lg mx-auto lg:mx-0">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="rounded-xl px-6 h-14 gap-3">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.5,1.5L6.5,1.5C5.672,1.5 5,2.172 5,3L5,21C5,21.828 5.672,22.5 6.5,22.5L17.5,22.5C18.328,22.5 19,21.828 19,21L19,3C19,2.172 18.328,1.5 17.5,1.5ZM12,21.5C11.172,21.5 10.5,20.828 10.5,20C10.5,19.172 11.172,18.5 12,18.5C12.828,18.5 13.5,19.172 13.5,20C13.5,20.828 12.828,21.5 12,21.5ZM17,17.5L7,17.5L7,4L17,4L17,17.5Z" />
                </svg>
                <div className="text-left">
                  <p className="text-xs opacity-80">Download on the</p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
              </Button>

              <Button size="lg" variant="outline" className="rounded-xl px-6 h-14 gap-3">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609,1.814L13.792,12L3.609,22.186C3.221,21.923 3,21.473 3,21L3,3C3,2.527 3.221,2.077 3.609,1.814ZM14.5,12.707L17.463,15.67L5.213,22.67C5.074,22.75 4.921,22.79 4.768,22.79C4.578,22.79 4.389,22.729 4.229,22.609L14.5,12.707ZM18.244,10.039L21.044,11.639C21.635,11.977 22,12.612 22,13.302C22,13.992 21.635,14.627 21.044,14.965L18.244,16.565L15.207,13.528L18.244,10.039ZM4.229,1.391C4.389,1.271 4.578,1.21 4.768,1.21C4.921,1.21 5.074,1.25 5.213,1.33L17.463,8.33L14.5,11.293L4.229,1.391Z" />
                </svg>
                <div className="text-left">
                  <p className="text-xs opacity-80">Get it on</p>
                  <p className="text-sm font-semibold">Google Play</p>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;
