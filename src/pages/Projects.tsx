import { motion } from "framer-motion";
import { MapPin, Calendar, Gauge, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const Projects = () => (
  <Layout>
    <section className="bg-secondary text-secondary-foreground py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" animate="visible" className="max-w-3xl">
          <motion.p variants={fadeUp} custom={0} className="text-primary font-display font-semibold uppercase text-sm tracking-wider mb-4">Our Work</motion.p>
          <motion.h1 variants={fadeUp} custom={1} className="text-4xl md:text-6xl font-display font-bold mb-6">Projects</motion.h1>
          <motion.p variants={fadeUp} custom={2} className="text-lg text-secondary-foreground/70 leading-relaxed">
            Building the infrastructure for Africa's clean energy future, one project at a time.
          </motion.p>
        </motion.div>
      </div>
    </section>

    {/* Flagship Project */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-card border border-border rounded-2xl overflow-hidden max-w-4xl mx-auto"
        >
          {/* Project Header */}
          <div className="bg-secondary text-secondary-foreground p-8 md:p-12">
            <motion.div variants={fadeUp} custom={0} className="inline-block bg-primary/20 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-4">
              FLAGSHIP PROJECT
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-display font-bold mb-4">
              18 TPD Bio-CNG Plant
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-secondary-foreground/70 text-lg">
              Our first commercial-scale waste-to-fuel facility, converting 18 tonnes of organic waste per day into compressed natural gas.
            </motion.p>
          </div>

          {/* Project Details */}
          <div className="p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                { icon: MapPin, label: "Location", value: "Ajebo, Ogun State, Nigeria" },
                { icon: Calendar, label: "Status", value: "Under Development" },
                { icon: Gauge, label: "Capacity", value: "18 Tonnes Per Day" },
              ].map((detail, i) => (
                <motion.div key={detail.label} variants={fadeUp} custom={i} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <detail.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{detail.label}</p>
                    <p className="font-semibold">{detail.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} custom={3} className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The 18 TPD Bio-CNG plant at Ajebo will process agricultural residues and municipal organic waste into compressed biogas — a clean-burning fuel suitable for transportation, cooking, and industrial use.
              </p>
              <p>
                This project represents a critical milestone in demonstrating the commercial viability of waste-to-fuel technology in West Africa, with plans for replication across Nigeria and the broader continent.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Future Pipeline */}
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-display font-bold mb-6">What's Next</motion.h2>
          <motion.p variants={fadeUp} custom={1} className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Our pipeline includes additional Bio-CNG plants across Nigeria and expansion into other African markets. Interested in partnering with us?
          </motion.p>
          <motion.div variants={fadeUp} custom={2}>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Partner With Us <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Projects;
