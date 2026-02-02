import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/85" />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 z-0 bg-[var(--gradient-hero)]" />
      
      {/* Animated Accent Circles */}
      <motion.div
        className="absolute top-20 right-10 w-64 h-64 rounded-full bg-lavender/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-peach/10 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Content */}
      <motion.div
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-5xl mx-auto text-center">
          {/* Subtitle Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-red-500 via-pink-500 to-blue-500 text-sm font-bold text-white shadow-lg uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              IONIX: YOUR AI PARTNER
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold mb-6 leading-tight"
          >
            <span className="bg-gradient-to-r from-primary via-accent to-gold bg-clip-text text-transparent">
              AI That Grows
            </span>
            {" "}
            <span className="bg-gradient-to-r from-peach via-primary to-lavender-dark bg-clip-text text-transparent">
              Your Business
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            variants={itemVariants}
            className="text-xl sm:text-2xl lg:text-3xl font-bold mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            <span className="bg-gradient-to-r from-gray-900 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              We Help Businesses Leverage AI
            </span>
          </motion.p>

          {/* Sliding Text - Left to Right and Right to Left */}
          <motion.div
            variants={itemVariants}
            className="mb-10 max-w-5xl mx-auto space-y-3 overflow-hidden"
          >
            {/* First Line - Left to Right */}
            <div className="h-8 overflow-hidden relative">
              <motion.div
                className="flex gap-12 whitespace-nowrap text-lg sm:text-xl lg:text-2xl font-bold"
                animate={{ x: ["-50%", "0%"] }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent"> For Cost Reduction</span>
                <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent"> For Time Savings</span>
                <span className="bg-gradient-to-r from-blue-500 to-yellow-500 bg-clip-text text-transparent"> For Competitive Advantage</span>
                <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent"> Faster Decision Making</span>
                <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent"> Streamlined Workflows</span>
                <span className="bg-gradient-to-r from-blue-500 to-yellow-500 bg-clip-text text-transparent"> Faster Go-to-Market</span>
              </motion.div>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center items-center"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection("cta")}
              className="bg-gradient-to-r from-primary via-lavender-dark to-accent hover:from-primary/90 hover:via-lavender-dark/90 hover:to-accent/90 text-primary-foreground px-10 py-7 text-xl font-bold shadow-2xl hover:shadow-3xl transition-all group rounded-full"
            >
              Book a Discovery Call
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
              <span>Fast Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
              <span>ROI-Focused</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
              <span>No Complexity</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex items-start justify-center p-2">
          <motion.div
            className="w-1.5 h-3 rounded-full bg-foreground/50"
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
