import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Leaf, Globe, Zap } from "lucide-react";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent rounded-full blur-[96px]" />
      </div>
      <div className="container mx-auto px-4 py-32 md:py-44 relative z-10">
        <motion.div initial="hidden" animate="visible" className="max-w-3xl">
          <motion.p variants={fadeUp} custom={0} className="text-primary font-display font-semibold tracking-wider uppercase text-sm mb-4">
            Ekun Energy Limited
          </motion.p>
          <motion.h1 variants={fadeUp} custom={1} className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
            Advancing Africa's <span className="text-primary">Energy Transition</span>
          </motion.h1>
          <motion.p variants={fadeUp} custom={2} className="text-lg md:text-xl text-secondary-foreground/70 mb-10 max-w-2xl leading-relaxed">
            A sustainable biofuel platform developing scalable waste-to-fuel solutions across Nigeria and Africa with our flagship Bio-CNG project.
          </motion.p>
          <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-4">
            <Link to="/projects" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Explore Our Projects <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 border border-secondary-foreground/20 px-8 py-4 rounded-lg font-semibold hover:bg-secondary-foreground/5 transition-colors">
              Learn More
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* What We Do */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.p variants={fadeUp} custom={0} className="text-primary font-display font-semibold uppercase text-sm tracking-wider mb-2">What We Do</motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-5xl font-display font-bold">Turning Waste Into Energy</motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Flame, title: "Bio-CNG Production", desc: "Converting organic waste into compressed natural gas — a clean, affordable transportation and cooking fuel." },
            { icon: Leaf, title: "Waste-to-Fuel Platform", desc: "Building scalable infrastructure that transforms agricultural and municipal waste into renewable energy." },
            { icon: Globe, title: "Africa-First Approach", desc: "Designing solutions purpose-built for African communities facing energy poverty and waste management challenges." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg hover:border-primary/30 transition-all duration-300"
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

    {/* Impact Numbers */}
    <section className="py-24 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "18 TPD", label: "Bio-CNG Capacity" },
            { value: "1", label: "Flagship Project" },
            { value: "Clean", label: "Energy Future" },
            { value: "Africa", label: "Focus Region" },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
              <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-secondary-foreground/60">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.div variants={fadeUp} custom={0} className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8">
            <Zap className="h-8 w-8 text-primary" />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-5xl font-display font-bold mb-6">
            Partner With Us
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
            Join us in building Africa's clean energy infrastructure. Whether as an investor, partner, or collaborator — let's power the future together.
          </motion.p>
          <motion.div variants={fadeUp} custom={3}>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Get In Touch <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Index;
