import { TrendingUp, DollarSign, RefreshCw, Target } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Impact = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: "30-70%",
      label: "faster operations",
      description: "Reduced turnaround time and faster internal workflows.",
    },
    {
      icon: DollarSign,
      value: "Higher",
      label: "revenue opportunities",
      description: "AI-powered sales and marketing help close more deals in less time.",
    },
    {
      icon: RefreshCw,
      value: "40-60%",
      label: "workload reduction",
      description: "Teams stop drowning in tasks and start driving growth.",
    },
    {
      icon: Target,
      value: "Better",
      label: "customer response time",
      description: "Automation creates faster communication and improved client experience.",
    },
  ];

  return (
    <section id="impact" className="py-12 lg:py-16 bg-muted/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            🚀 Impact
          </h2>
          <p className="text-xl text-foreground/80">
            Business Results That Matter
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="glass-card p-8 rounded-2xl text-center hover-lift"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6">
                <metric.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-gradient mb-2">
                {metric.value}
              </div>
              <div className="text-lg font-semibold text-foreground mb-3">
                📈 {metric.label}
              </div>
              <p className="text-sm text-foreground/70 leading-relaxed">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="glass-card p-8 rounded-2xl">
            <p className="text-lg text-foreground/80 leading-relaxed">
              📉 <strong>Reduced reliance on manual labor</strong> — Scale
              without hiring more staff. This is AI built for business outcomes,
              not AI for the sake of AI.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Impact;
