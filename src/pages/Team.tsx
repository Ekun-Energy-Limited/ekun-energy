import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import founderImg from "@/assets/founder.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const Team = () => (
  <Layout>
    <section className="bg-secondary text-secondary-foreground py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" animate="visible" className="max-w-3xl">
          <motion.p variants={fadeUp} custom={0} className="text-primary font-display font-semibold uppercase text-sm tracking-wider mb-4">Our People</motion.p>
          <motion.h1 variants={fadeUp} custom={1} className="text-4xl md:text-6xl font-display font-bold mb-6">Leadership</motion.h1>
          <motion.p variants={fadeUp} custom={2} className="text-lg text-secondary-foreground/70 leading-relaxed">
            Meet the team driving Africa's clean energy future.
          </motion.p>
        </motion.div>
      </div>
    </section>

    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 flex justify-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
          className="bg-card border border-border rounded-2xl overflow-hidden max-w-md w-full hover:shadow-xl transition-shadow duration-300"
        >
          <div className="aspect-[3/4] overflow-hidden">
            <img src={founderImg} alt="Oyeleke Oluwafolakanmi" className="w-full h-full object-cover object-top" />
          </div>
          <div className="p-8 text-center">
            <h3 className="font-display font-bold text-2xl mb-1">Oyeleke Oluwafolakanmi</h3>
            <p className="text-primary font-semibold mb-4">CEO & Founder</p>
            <p className="text-muted-foreground leading-relaxed">
              A passionate entrepreneur committed to solving Africa's energy deficit through innovative biofuel technology and sustainable waste management solutions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Team;
