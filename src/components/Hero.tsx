import { FC, ReactNode } from "react";
import {
  FaCode,
  FaCloud,
  FaDatabase,
  FaMicrochip,
  FaShieldAlt,
  FaUsers,
  FaNetworkWired,
  FaLayerGroup,
  FaServer,
  FaArrowRight,
  FaStar,
  FaReact,
  FaJava,
  FaLock,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGraduationCap,
  FaBriefcase,
  FaHandsHelping,
  FaAward,
  FaHeart,
  FaClock,
  FaListAlt,
} from "react-icons/fa";
import { BiData } from "react-icons/bi";
import { HiCube } from "react-icons/hi";
import {
  SiTypescript,
  SiPython,
  SiKubernetes,
  SiDocker,
  SiTensorflow,
} from "react-icons/si";
import { Sparkles } from "lucide-react";
import logo from "@/assets/logo.png";

// ✅ Button Component
interface ButtonProps {
  children: ReactNode;
  size?: "lg" | "md";
  variant?: "outline" | "solid";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

const Button: FC<ButtonProps> = ({
  children,
  size = "md",
  variant = "solid",
  className = "",
  onClick,
  type = "button",
}) => {
  const baseStyles = "font-semibold rounded-lg transition-all duration-300";
  const sizeStyles = size === "lg" ? "px-8 py-4" : "px-6 py-3";
  const variantStyles =
    variant === "outline"
      ? "border-2 border-green-600 text-green-600 hover:bg-green-50"
      : "bg-gradient-to-r from-green-700 to-green-600 text-white hover:from-green-800 hover:to-green-700 shadow-lg hover:shadow-xl";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
    >
      {children}
    </button>
  );
};

// ✅ Navbar Component
const Navbar: FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-green-800 text-white shadow-lg z-50">
      <div className="container mx-auto flex justify-between items-center py-3 px-4">
        <div className="text-xl font-bold">Nim Technologies</div>
        <div className="flex gap-6">
          {[
            "hero",
            "about",
            "services",
            "products",
            "industries",
            "academy",
            "technologies",
            "contact",
          ].map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className="hover:text-gray-300 transition"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

// ✅ Hero Component
const Hero: FC = () => {
  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const jobCategories = [
    { icon: <FaUsers />, label: "UAE Nationals", link: "#" },
    { icon: <FaGraduationCap />, label: "Fresh Graduates", link: "#" },
    { icon: <FaStar />, label: "Private Sector Jobs", link: "#" },
    { icon: <FaBriefcase />, label: "Experienced", link: "#" },
    { icon: <FaHandsHelping />, label: "People of Determination", link: "#" },
    { icon: <FaAward />, label: "Scholarships", link: "#" },
    { icon: <FaHeart />, label: "Volunteers", link: "#" },
    { icon: <FaClock />, label: "Urgent Need", link: "#" },
    { icon: <FaListAlt />, label: "All Jobs", link: "#" },
  ];

  const jobSectors = [
    { title: "Administration Support", items: ["Administrative", "Sales", "Customer Service"] },
    { title: "Audit and Finance", items: ["Audit", "Financial"] },
    { title: "Education", items: ["Higher Education", "Mentoring and Guidance"] },
    { title: "Engineering", items: ["Civil Engineering", "Marine Engineering"] },
    { title: "Information Technology", items: ["Application Development", "Infrastructure"] },
    { title: "Human Resources", items: ["Talent Management", "Organizational Development"] },
  ];

  const employers = [
    { logo: logo, name: "Dubai Corporation For Ambulance Services" },
    { logo: logo, name: "Dubai Courts Department" },
    { logo: logo, name: "Community Development Authority" },
    { logo: logo, name: "Dubai Health" },
    { logo: logo, name: "Dubai Land Department" },
    { logo: logo, name: "Dubai Municipality" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-white to-green-50">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,197,94,0.05),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(34,197,94,0.08),transparent_50%)]" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-4">
              <Sparkles className="h-4 w-4" />
              Engineering Digital Intelligence
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              From Ideas to Impact —{" "}
              <span className="text-primary">We Engineer What's Next</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We build intelligent products, platforms, and experiences powered by{" "}
              <span className="text-primary font-semibold">AI</span>,{" "}
              <span className="text-primary font-semibold">Cloud</span>, and{" "}
              <span className="text-primary font-semibold">Data</span>. Whether
              you're a startup or an enterprise — we turn your challenges into
              scalable digital success.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                className="gradient-primary shadow-glow text-lg px-8 group"
                onClick={() => scrollToSection("services")}
              >
                Explore Our World
                <FaArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-primary/30 hover:bg-primary/5"
                onClick={() => scrollToSection("contact")}
              >
                Get in Touch
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">7+</div>
                <div className="text-sm text-muted-foreground mt-1">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">120+</div>
                <div className="text-sm text-muted-foreground mt-1">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground mt-1">Enterprise Platforms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">100K+</div>
                <div className="text-sm text-muted-foreground mt-1">Users Impacted</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-green-600/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 rounded-full bg-green-600 animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="relative py-20 md:py-28 bg-gradient-to-b from-green-50/30 to-white font-['Roboto']"
      >
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 flex justify-center">
            <img
              src={logo}
              alt="Nim Technologies Logo"
              className="w-52 sm:w-64 md:w-72 rounded-2xl shadow-elegant hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-primary">Nim Technologies</span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6 text-justify">
              Nim Technologies is a forward-thinking digital solutions company
              committed to empowering businesses through technology. We specialize
              in web development, software solutions, and digital transformation
              strategies designed to drive innovation and scalability.
            </p>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed text-justify">
              With a focus on quality, performance, and security, we craft
              intelligent systems that make complex business operations seamless.
              At Nim Technologies, our mission is to simplify technology —
              helping businesses grow smarter and faster in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* ✅ NEW IT MODEL SECTION (Scrolling) */}
      <section
        id="itmodel"
        className="relative py-20 bg-gradient-to-b from-green-100 via-white to-green-50 overflow-hidden"
      >
        <div className="container mx-auto px-6 text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">IT Expertise</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We combine innovation, performance, and security to craft powerful IT
            solutions that empower businesses across industries. From development
            to deployment, Nim Technologies ensures your success through
            technology excellence.
          </p>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="flex items-center gap-8 animate-scrollRightToLeft whitespace-nowrap">
            {Array(2)
              .fill([
                { icon: <FaCode className="text-green-700 text-4xl" />, text: "Web Development" },
                { icon: <FaCloud className="text-green-700 text-4xl" />, text: "Cloud Computing" },
                { icon: <FaDatabase className="text-green-700 text-4xl" />, text: "Data Engineering" },
                { icon: <FaShieldAlt className="text-green-700 text-4xl" />, text: "Cyber Security" },
                { icon: <FaMicrochip className="text-green-700 text-4xl" />, text: "AI & Machine Learning" },
                { icon: <FaServer className="text-green-700 text-4xl" />, text: "DevOps Solutions" },
                { icon: <FaUsers className="text-green-700 text-4xl" />, text: "Team Collaboration" },
                { icon: <FaReact className="text-green-700 text-4xl" />, text: "React Applications" },
                { icon: <SiPython className="text-green-700 text-4xl" />, text: "Python Automation" },
              ])
              .flat()
              .map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center min-w-[220px] bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 border border-green-100 hover:shadow-lg hover:scale-105 transition-all"
                >
                  {item.icon}
                  <p className="mt-3 font-medium text-green-700">{item.text}</p>
                </div>
              ))}
          </div>
        </div>

        <style>
          {`
          @keyframes scrollRightToLeft {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scrollRightToLeft {
            display: flex;
            animation: scrollRightToLeft 25s linear infinite;
            width: max-content;
          }
          `}
        </style>
      </section>

      {/* Job Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
            {jobCategories.map((category) => (
              <a
                key={category.label}
                href={category.link}
                className="flex flex-col items-center p-4 hover:bg-green-50 rounded-lg transition-colors"
              >
                <div className="text-green-600 text-2xl mb-2">{category.icon}</div>
                <span className="text-sm text-gray-600 text-center">{category.label}</span>
              </a>
            ))}
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {jobSectors.map((sector) => (
              <div key={sector.title} className="p-6 bg-green-50 rounded-lg">
                <h3 className="text-lg font-semibold text-green-800 mb-4">{sector.title}</h3>
                <ul className="space-y-2">
                  {sector.items.map((item) => (
                    <li key={item} className="text-green-600 hover:text-green-700">
                      <a href="#">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-8">Our Employers</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {employers.map((employer) => (
                <div key={employer.name} className="flex flex-col items-center">
                  <img
                    src={employer.logo}
                    alt={employer.name}
                    className="w-24 h-24 object-contain mb-2"
                  />
                  <p className="text-sm text-center text-gray-600">{employer.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export { Button, Navbar, Hero };
