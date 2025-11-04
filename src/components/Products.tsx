import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const Products = () => {
  const products = [
    {
      logo: "📊",
      name: "Nim Books",
      tagline: "Simplify Finance. Amplify Focus.",
      description:
        "Nim Books is an intelligent accounting software designed for modern businesses to streamline financial operations with real-time insights and cloud access.",
      features: [
        "Smart Financial Insights",
        "GST-Ready Invoicing",
        "Bank-Level Security",
        "Works Seamlessly on Web & Mobile",
      ],
    },
    {
      logo: "🧾",
      name: "Nim Pay",
      tagline: "Seamless Payments. Simplified.",
      description:
        "Nim Pay offers fast and secure payment management for businesses. Handle transactions, split bills, and generate instant reports — all in one platform.",
      features: [
        "Instant Digital Payments",
        "Invoice-to-Pay Integration",
        "Fraud Detection System",
        "Analytics Dashboard",
      ],
    },
  ];

  return (
    <section id="products" className="py-16 md:py-28 bg-secondary/30 font-['Roboto']">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
            Our Flagship Products
          </h2>
          <p className="text-lg sm:text-xl text-primary font-semibold">
            Innovation that Empowers Businesses
          </p>
        </div>

        {/* Responsive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {products.map((product, index) => (
            <Card
              key={index}
              className="flex flex-col justify-between p-6 sm:p-8 md:p-10 rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-300 bg-white/90 backdrop-blur-sm"
            >
              {/* Logo + Title */}
              <div className="text-center mb-5">
                <div className="text-5xl sm:text-6xl mb-3">{product.logo}</div>
                <h3 className="text-xl sm:text-2xl font-bold">{product.name}</h3>
                <p className="text-primary text-sm sm:text-base font-medium">
                  {product.tagline}
                </p>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm sm:text-base mb-5 leading-relaxed text-justify">
                {product.description}
              </p>

              {/* Features */}
              <div className="space-y-3 mb-6">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 sm:gap-3">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground text-sm sm:text-base">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <Button className="gradient-primary shadow-glow group w-full sm:w-auto mx-auto">
                Explore {product.name}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
