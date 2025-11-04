import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from "lucide-react";
import logo from "@/assets/logo.png";

export const Footer = () => {
  // smooth scroll function
  const scrollToSection = (id) => {
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="bg-green-50 border-t border-green-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="NIM Technologies" className="h-10 w-auto" />
              <span className="text-xl font-bold">
                NIM <span className="text-green-600">Technologies</span>
              </span>
            </div>
            <p className="text-green-700 mb-6 max-w-md">
              Engineering digital intelligence that drives growth. From AI and Cloud to Data Analytics and beyond.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection("#services")}
                  className="text-muted-foreground hover:text-green-600 transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#products")}
                  className="text-muted-foreground hover:text-green-600 transition-colors"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#industries")}
                  className="text-muted-foreground hover:text-green-600 transition-colors"
                >
                  Industries
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#academy")}
                  className="text-muted-foreground hover:text-green-600 transition-colors"
                >
                  Academy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@nimtech.com" className="hover:text-green-600 transition-colors">
                  info@nimtech.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+1234567890" className="hover:text-green-600 transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span>
                  Global Presence
                  <br />
                  7+ Countries
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} NIM Technologies. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-green-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-green-600 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-green-600 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
