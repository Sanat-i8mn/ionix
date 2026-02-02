import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const SocialProof = () => {
  const testimonials = [
    {
      quote:
        "IONIX transformed our operations in ways we didn't think were possible. The AI solutions they built have saved us hundreds of hours every month.",
      author: "Sarah Mitchell",
      role: "COO, Tech Solutions Inc",
      rating: 5,
    },
    {
      quote:
        "We saved hundreds of hours per month and doubled our team's productivity. The ROI was clear within the first quarter.",
      author: "James Parker",
      role: "VP of Operations, Growth Co",
      rating: 5,
    },
    {
      quote:
        "Our sales productivity doubled and our team finally has time to focus on closing deals instead of admin work.",
      author: "Emily Chen",
      role: "Sales Director, Enterprise Plus",
      rating: 5,
    },
  ];

  const trustedBy = [
    "TechCorp",
    "InnovateAI",
    "DataFlow",
    "CloudScale",
    "NexGen",
    "FutureOps",
  ];

  return (
    <section id="social-proof" className="py-12 lg:py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            💬 Social Proof
          </h2>
          <p className="text-xl text-foreground/80">
            What Our Clients Say
          </p>
        </motion.div>

        {/* Trusted By Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider">
            Trusted By
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {trustedBy.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="text-xl font-bold text-foreground/40 hover:text-foreground/70 transition-colors"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass-card p-8 rounded-2xl hover-lift"
            >
              <Quote className="w-10 h-10 text-primary/30 mb-4" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent text-accent"
                  />
                ))}
              </div>

              <p className="text-foreground/80 leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              <div className="border-t border-border pt-4">
                <p className="font-bold text-foreground">
                  {testimonial.author}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Case Studies CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-foreground/80">
            Want to see detailed results?{" "}
            <a
              href="#cta"
              className="text-primary font-semibold hover:underline"
            >
              Contact us for case studies →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProof;
