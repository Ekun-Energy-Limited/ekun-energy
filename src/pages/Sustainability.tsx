import { motion } from "framer-motion";
import { Recycle, TreePine, Droplets, Wind, Users, TrendingUp } from "lucide-react";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const sdgs = [
  { icon: Droplets, num: "SDG 6", title: "Clean Water", desc: "Reducing water pollution from organic waste through proper processing." },
  { icon: Wind, num: "SDG 7", title: "Affordable & Clean Energy", desc: "Producing Bio-CNG as an affordable, clean fuel alternative." },
  { icon: Users, num: "SDG 8", title: "Decent Work", desc: "Creating green jobs across the waste collection and biofuel value chain." },
  { icon: TrendingUp, num: "SDG 9", title: "Industry & Innovation", desc: "Building innovative waste-to-fuel infrastructure across Africa." },
  { icon: Recycle, num: "SDG 12", title: "Responsible Consumption", desc: "Turning waste streams into valuable energy resources." },
  { icon: TreePine, num: "SDG 13", title: "Climate Action", desc: "Displacing fossil fuels and reducing methane emissions from landfills." },
];

const Sustainability = () => (
  <Layout>
    <section className="bg-secondary text-secondary-foreground py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" animate="visible" className="max-w-3xl">
          <motion.p variants={fadeUp} custom={0} className="text-primary font-display font-semibold uppercase text-sm tracking-wider mb-4">Our Impact</motion.p>
          <motion.h1 variants={fadeUp} custom={1} className="text-4xl md:text-6xl font-display font-bold mb-6">Sustainability</motion.h1>
          <motion.p variants={fadeUp} custom={2} className="text-lg text-secondary-foreground/70 leading-relaxed">
            Sustainability isn't a department at Ekun Energy — it's our entire business model. Every tonne of waste we process is a step toward a cleaner, more equitable future.
          </motion.p>
        </motion.div>
      </div>
    </section>

    {/* Circular Economy */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-display font-bold mb-6">The Circular Economy</motion.h2>
          <motion.p variants={fadeUp} custom={1} className="text-muted-foreground text-lg leading-relaxed">
            Our Bio-CNG model creates a closed-loop system: organic waste is collected, processed into biogas, purified into CNG, and delivered as clean fuel — while the digestate becomes organic fertilizer for agriculture. Nothing is wasted.
          </motion.p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Collect", desc: "Organic waste from farms and cities" },
            { step: "02", title: "Process", desc: "Anaerobic digestion produces biogas" },
            { step: "03", title: "Purify", desc: "Biogas upgraded to Bio-CNG" },
            { step: "04", title: "Deliver", desc: "Clean fuel + organic fertilizer" },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground font-display font-bold text-xl flex items-center justify-center mx-auto mb-4">
                {item.step}
              </div>
              <h4 className="font-display font-bold text-lg mb-2">{item.title}</h4>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* SDG Alignment */}
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-display font-bold mb-4">UN SDG Alignment</motion.h2>
          <motion.p variants={fadeUp} custom={1} className="text-muted-foreground text-lg">Our work directly contributes to multiple Sustainable Development Goals.</motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {sdgs.map((sdg, i) => (
            <motion.div
              key={sdg.num}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="bg-card border border-border rounded-2xl p-6 hover:border-accent/40 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <sdg.icon className="h-5 w-5 text-accent" />
                </div>
                <span className="text-xs font-semibold text-accent uppercase">{sdg.num}</span>
              </div>
              <h4 className="font-display font-bold mb-2">{sdg.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{sdg.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Sustainability;
