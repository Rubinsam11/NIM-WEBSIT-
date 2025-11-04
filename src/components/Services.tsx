import { Brain, Cloud, Code, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Brain,
    title: "AI & Data Solutions",
    description: "Empowering businesses with automation, intelligence, and predictive insights through advanced machine learning and analytics.",
    features: ["AI-Powered Analytics", "Computer Vision & NLP", "Business Intelligence", "Predictive Analytics"]
  },
  {
    icon: Cloud,
    title: "Cloud & SaaS Development",
    description: "Building scalable cloud applications and enterprise software that grows with your business needs.",
    features: ["SaaS Platforms", "Cloud Migration", "DevOps & CI/CD", "API Integration"]
  },
  {
    icon: Code,
    title: "Web & App Development",
    description: "From concept to code, we craft seamless digital platforms that scale and deliver exceptional user experiences.",
    features: ["Custom Web Apps", "Mobile Development", "E-commerce Platforms", "UI/UX Design"]
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Performance-driven campaigns designed to accelerate visibility, engagement, and measurable ROI.",
    features: ["SEO & SEM", "Social Media", "Content Strategy", "Marketing Automation"]
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-subtle" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Engineering <span className="text-primary">Digital Growth</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            NIM Technologies blends innovation and execution — delivering future-ready digital ecosystems
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="p-8 hover:shadow-glow transition-all duration-300 group cursor-pointer border-border/50 hover:border-primary/30"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <service.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="text-sm flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
