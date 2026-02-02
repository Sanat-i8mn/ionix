import { CheckCircle, TrendingUp, DollarSign, Zap, Brain, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const Benefits = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const benefits = [
    {
      icon: TrendingUp,
      title: "More Output With the Same Team",
      description:
        "AI handles repetitive, time-consuming work so your people can focus on high-value tasks.",
    },
    {
      icon: DollarSign,
      title: "Lower Operational Cost",
      description:
        "AI reduces manpower costs, errors, delays, and overhead.",
    },
    {
      icon: Zap,
      title: "Faster Growth",
      description:
        "Optimized workflows → faster execution → better customer experience → increased revenue.",
    },
    {
      icon: Brain,
      title: "Clear, Actionable Intelligence",
      description:
        "AI enhances decision-making with instant data access and smart insights.",
    },
    {
      icon: Rocket,
      title: "Stronger Sales & Marketing",
      description:
        "AI improves lead management, outreach, targeting, and campaign performance.",
    },
    {
      icon: CheckCircle,
      title: "New Capabilities for Your Business",
      description:
        "Automations, agents, insights, forecasting, intelligent workflows — tailored to your needs.",
    },
  ];

  return (
    <section id="benefits" className="py-12 lg:py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            What You Can Get
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
              className="glass-card p-8 rounded-2xl cursor-pointer hover-lift"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 transition-transform ${
                  expandedIndex === index ? "scale-110" : ""
                }`}
              >
                <benefit.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">
                ✔ {benefit.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
