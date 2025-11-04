import { 
  ShoppingBag, 
  Hotel, 
  GraduationCap, 
  Heart, 
  Factory, 
  UtensilsCrossed,
  Layers,
  Building2
} from "lucide-react";

const industries = [
  { icon: ShoppingBag, name: "Retail" },
  { icon: Hotel, name: "Hospitality" },
  { icon: GraduationCap, name: "Education" },
  { icon: Heart, name: "HealthTech" },
  { icon: Factory, name: "Manufacturing" },
  { icon: UtensilsCrossed, name: "FoodTech" },
  { icon: Layers, name: "SaaS" },
  { icon: Building2, name: "Real Estate" }
];

export const Industries = () => {
  return (
    <section id="industries" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Industries We <span className="text-primary">Empower</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We build domain-specific digital ecosystems that redefine how industries work
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto mb-12">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group p-6 md:p-8 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-elegant transition-all duration-300 cursor-pointer"
            >
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="p-4 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <industry.icon className="h-6 w-6 md:h-8 md:w-8" />
                </div>
                <h3 className="font-semibold text-sm md:text-base group-hover:text-primary transition-colors">
                  {industry.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-foreground max-w-2xl mx-auto">
          Our solutions have driven measurable impact — from AI-powered restaurants to intelligent learning systems
        </p>
      </div>
    </section>
  );
};
