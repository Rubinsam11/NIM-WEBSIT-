import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Briefcase, Brain, Award, ArrowRight } from "lucide-react";

const highlights = [
  { icon: Users, value: "1000+", label: "Students Upskilled" },
  { icon: Briefcase, value: "85%", label: "Placement Success" },
  { icon: Brain, value: "Real", label: "Hands-on Projects" },
  { icon: Award, value: "Top", label: "Industry Experts" },
];

export const Academy = () => {
  return (
    <section id="academy" className="py-12 sm:py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-3 sm:px-5 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-2 sm:mb-4">
              Nim <span className="text-primary">Academy</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Empowering Future Innovators
            </p>
          </div>

          {/* Highlight Card */}
          <Card className="p-5 sm:p-8 md:p-12 mb-8 md:mb-12">
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed text-center">
              At Nim Academy, we believe learning should be practical, future-ready, and
              industry-aligned. We train aspiring professionals in AI, Data, Full Stack,
              Cloud, and Design — guided by working experts.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              {highlights.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex p-3 sm:p-4 rounded-lg bg-primary/10 text-primary mb-2 sm:mb-3">
                    <item.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="text-lg sm:text-2xl md:text-3xl font-bold text-primary mb-0.5 sm:mb-1">
                    {item.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{item.label}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Button */}
          <div className="text-center">
            <Button
              size="lg"
              className="gradient-primary shadow-glow group text-sm sm:text-base px-5 sm:px-6 py-2 sm:py-3"
            >
              Discover Nim Academy
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
