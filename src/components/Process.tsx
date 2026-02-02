import { Search, Map, Lightbulb, Code, Rocket, HeadphonesIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Process = () => {
  const steps = [
    {
      icon: Search,
      number: "1",
      title: "Discovery Call",
      description: "We understand your business, workflows, and goals.",
    },
    {
      icon: Map,
      number: "2",
      title: "Use-Case Mapping",
      description: "We identify the highest-impact AI opportunities.",
    },
    {
      icon: Lightbulb,
      number: "3",
      title: "Solution Design",
      description: "We plan the ideal agent, automation, or AI workflow.",
    },
    {
      icon: Code,
      number: "4",
      title: "Development & Integration",
      description: "We build fast — deliveries typically in weeks, not months.",
    },
    {
      icon: Rocket,
      number: "5",
      title: "Deployment & Team Training",
      description: "Your team learns how to use and benefit from the AI.",
    },
    {
      icon: HeadphonesIcon,
      number: "6",
      title: "Ongoing Support (Optional)",
      description: "We help you grow your AI capabilities over time.",
    },
  ];

  return (
    <section id="process" className="py-12 lg:py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            🔍 How It Works
          </h2>
          <p className="text-xl text-foreground/80">Your Process</p>
        </motion.div>

        {/* Desktop Timeline View */}
        <div className="hidden lg:block max-w-7xl mx-auto">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            
            <div className="grid grid-cols-6 gap-4">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="glass-card p-6 rounded-2xl hover-lift text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 relative z-10">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-sm font-bold text-primary mb-2">
                      Step {step.number}
                    </div>
                    <h3 className="text-lg font-bold mb-3 text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Accordion View */}
        <div className="lg:hidden max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="glass-card rounded-2xl px-6 border-0"
                >
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-primary mb-1">
                          Step {step.number}
                        </div>
                        <div className="font-bold text-foreground">
                          {step.title}
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-0 pb-6 pl-16">
                    <p className="text-foreground/70 leading-relaxed">
                      {step.description}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Process;
