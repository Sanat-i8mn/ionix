import { AlertCircle, Clock, Target, Users, TrendingDown, Layers, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

const PainPoints = () => {
  const painPoints = [
    {
      icon: Users,
      text: "Teams overloaded with repetitive tasks",
    },
    {
      icon: Clock,
      text: "Manual processes slowing down operations",
    },
    {
      icon: Target,
      text: "Sales follow-ups slipping through the cracks",
    },
    {
      icon: TrendingDown,
      text: "Marketing efforts taking too much time",
    },
    {
      icon: AlertCircle,
      text: "Decisions delayed because data isn't easily available",
    },
    {
      icon: Layers,
      text: "Departments working in silos with no automation",
    },
    {
      icon: HelpCircle,
      text: "Leaders unsure how or where AI can help",
    },
  ];

  return (
    <section id="pain-points" className="py-12 lg:py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-display font-bold mb-6">
            <span className="bg-gradient-to-r from-destructive via-accent to-primary bg-clip-text text-transparent">
              You're Losing Time, Money, and Team Energy — Without Realizing It
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card p-6 rounded-2xl hover-lift"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0">
                  <point.icon className="w-6 h-6 text-destructive" />
                </div>
                <p className="text-foreground font-medium leading-relaxed">
                  {point.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
