import { Target, Zap, Heart, Wrench, Brain, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WhyIONIX = () => {
  const differentiators = [
    {
      icon: Target,
      text: "We focus on ROI, not just technology",
    },
    {
      icon: Zap,
      text: "Fast delivery: weeks, not months",
    },
    {
      icon: Heart,
      text: "Easy adoption for teams (no complexity)",
    },
    {
      icon: Wrench,
      text: "Custom solutions — not generic tools",
    },
    {
      icon: Brain,
      text: "Real business understanding, not just coding",
    },
    {
      icon: MessageCircle,
      text: "Clear communication, predictable results",
    },
  ];

  return (
    <section id="why-ionix" className="py-12 lg:py-16 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[var(--gradient-hero)] opacity-30" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            📌 Why IONIX?
          </h2>
          <p className="text-xl text-foreground/80">Your Differentiators</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {differentiators.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="glass-card p-6 rounded-2xl hover-lift"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-foreground font-semibold leading-relaxed">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <div className="glass-card inline-block px-8 py-4 rounded-full">
            <p className="text-lg font-semibold text-foreground">
              IONIX is built to deliver business value, not buzzwords.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyIONIX;
