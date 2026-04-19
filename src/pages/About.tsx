import { motion } from "framer-motion";
import { Target, Eye, Lightbulb } from "lucide-react";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="bg-secondary text-secondary-foreground py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" animate="visible" className="max-w-3xl">
          <motion.p variants={fadeUp} custom={0} className="text-primary font-display font-semibold uppercase text-sm tracking-wider mb-4">About Us</motion.p>
          <motion.h1 variants={fadeUp} custom={1} className="text-4xl md:text-6xl font-display font-bold mb-6">Our Story</motion.h1>
          <motion.p variants={fadeUp} custom={2} className="text-lg text-secondary-foreground/70 leading-relaxed">
            Ekun Energy Limited is a sustainable biofuel platform developing scalable waste-to-fuel solutions across Nigeria and Africa. We are driven by the urgent need to address energy poverty while creating circular economies from organic waste.
          </motion.p>
        </motion.div>
      </div>
    </section>

    {/* Mission, Vision, Values */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: "Our Mission",
              desc: "To accelerate Africa's energy transition by developing commercially viable, waste-to-fuel platforms that deliver clean, affordable energy to communities and industries.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              desc: "A future where Africa leads the global clean energy revolution — powered by locally sourced, renewable biofuels that eliminate waste and create prosperity.",
            },
            {
              icon: Lightbulb,
              title: "Our Approach",
              desc: "We combine innovative engineering with deep local knowledge to build modular Bio-CNG plants that convert agricultural and municipal waste into compressed natural gas.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="bg-card border border-border rounded-2xl p-8"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <item.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* The Problem */}
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-display font-bold mb-8 text-center">
            The Energy Challenge
          </motion.h2>
          <motion.div variants={fadeUp} custom={1} className="space-y-6 text-muted-foreground leading-relaxed text-lg">
            <p>
              Over 600 million people in Sub-Saharan Africa lack access to reliable energy. Meanwhile, millions of tonnes of organic waste are generated annually with no sustainable disposal pathway — creating both a public health crisis and a missed energy opportunity.
            </p>
            <p>
              Ekun Energy exists to bridge this gap. By converting waste into Bio-CNG, we create a dual impact: cleaner cities and affordable energy. Our flagship project in Ogun State, Nigeria, is the first step in a continent-wide vision.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default About;
