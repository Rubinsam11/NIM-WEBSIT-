import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Card } from "@/components/ui/card";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export const Contact = () => {
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      console.log(values);
      toast({
        title: "Success!",
        description: "Your message has been sent successfully.",
      });
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="py-16 bg-muted/50 font-['Roboto']">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* === Header Text === */}
        <div className="text-center space-y-4 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Contact Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Have questions? We'd love to hear from you. Send us a message or
            visit our office.
          </p>
        </div>

        {/* === Responsive Grid Layout === */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">
          {/* === Left Side (Map) === */}
          <div className="w-full h-[300px] sm:h-[350px] md:h-[420px] rounded-2xl overflow-hidden shadow-lg border border-primary/20">
            <iframe
              title="Our Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.476447448105!2d77.435!3d8.178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04edb3c84d35b1%3A0x8b1e4!2sNagercoil!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

          {/* === Right Side (Form) === */}
          <Card className="p-4 sm:p-6 md:p-8 shadow-elegant bg-white/90 backdrop-blur">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4 sm:space-y-5"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm md:text-base">Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your name"
                          {...field}
                          className="text-sm md:text-base"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm md:text-base">Email</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="your@email.com"
                          type="email"
                          {...field}
                          className="text-sm md:text-base"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm md:text-base">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Your message..."
                          className="min-h-[100px] md:min-h-[130px] text-sm md:text-base"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full bg-primary text-white hover:bg-primary/90 transition-all rounded-lg py-2 md:py-3 text-sm md:text-base font-semibold"
                >
                  Send Message
                </Button>
              </form>
            </Form>
          </Card>
        </div>

        {/* === Optional: Feature Section Below === */}
        <Card className="p-6 md:p-10 shadow-elegant mt-12">
          <div className="border-t pt-8">
            <h3 className="text-xl md:text-2xl font-bold mb-6 text-center">
              Why Businesses Choose Nim Books
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Automated Workflows",
                  description:
                    "Save hours every week with automated invoice generation, payment reminders, and expense categorization.",
                },
                {
                  title: "Real-Time Analytics",
                  description:
                    "Make informed decisions with live dashboards showing profit margins, cash flow trends, and expense patterns.",
                },
                {
                  title: "Multi-User Access",
                  description:
                    "Collaborate with your team and accountant with role-based permissions and activity tracking.",
                },
                {
                  title: "Tax Compliance",
                  description:
                    "Stay compliant with built-in GST calculations, TDS tracking, and one-click tax reports ready for filing.",
                },
                {
                  title: "Smart Integrations",
                  description:
                    "Connect seamlessly with your bank accounts, payment gateways, and popular business tools.",
                },
                {
                  title: "24/7 Support",
                  description:
                    "Get help whenever you need it with our dedicated support team and comprehensive knowledge base.",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-colors"
                >
                  <h4 className="font-semibold mb-2 text-foreground text-base md:text-lg">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-6 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 text-center">
            <p className="text-lg font-semibold mb-2">Start from today</p>
            <p className="text-muted-foreground text-sm">
              • Full access to all features • Cancel anytime
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};
