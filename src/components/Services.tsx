import {
  Settings,
  TrendingUp,
  Megaphone,
  Search,
  Sparkles,
  Plug,
  GraduationCap,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Search,
      title: "Process Discovery & Use-Case Identification",
      description:
        "We help you uncover exactly where AI will create the biggest impact in your organization.",
    },
    {
      icon: Sparkles,
      title: "Custom AI Solutions & New Capabilities",
      description:
        "Forecasting models, decision-support agents, workflow AI, internal copilots — built around your business needs.",
    },
    {
      icon: Plug,
      title: "Integration With Your Existing Systems",
      description:
        "ERP, CRM, HRIS, WMS, TMS, internal tools — wherever you work, AI works with you.",
    },
    {
      icon: Settings,
      title: "AI for Operations & Processes",
      description:
        "Optimize workflows, eliminate manual steps, automate internal tasks, and improve efficiency across departments.",
    },
    {
      icon: TrendingUp,
      title: "AI for Sales",
      description:
        "Lead qualification, automated follow-ups, CRM updates, opportunity scoring, sales assistant agents.",
    },
    {
      icon: Megaphone,
      title: "AI for Marketing",
      description:
        "Content workflows, campaign optimization, segmentation, and AI-driven audience insights.",
    },
    {
      icon: GraduationCap,
      title: "AI Training for Teams",
      description:
        "We ensure your team can adopt, manage, and scale your new AI systems confidently.",
    },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-12 lg:py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            🧠 Our Services
          </h2>
          <p className="text-xl text-foreground/80">
            Clear, Business-Friendly
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card p-8 rounded-2xl hover-lift group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-foreground">
                {service.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed mb-6">
                {service.description}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection("cta")}
                className="text-primary hover:text-primary/80 p-0 h-auto font-semibold"
              >
                Learn more →
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
