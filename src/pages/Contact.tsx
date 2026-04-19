import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent!", description: "We'll get back to you shortly." });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Layout>
      <section className="bg-secondary text-secondary-foreground py-24 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" animate="visible" className="max-w-3xl">
            <motion.p variants={fadeUp} custom={0} className="text-primary font-display font-semibold uppercase text-sm tracking-wider mb-4">Get In Touch</motion.p>
            <motion.h1 variants={fadeUp} custom={1} className="text-4xl md:text-6xl font-display font-bold mb-6">Contact Us</motion.h1>
            <motion.p variants={fadeUp} custom={2} className="text-lg text-secondary-foreground/70 leading-relaxed">
              Interested in partnering, investing, or learning more? We'd love to hear from you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="md:col-span-2 space-y-8">
              {[
                { icon: Mail, label: "Email", value: "fola@ekunenergy.com.ng", href: "mailto:fola@ekunenergy.com.ng" },
                { icon: Phone, label: "Phone", value: "+234 905 802 5285", href: "tel:+2349058025285" },
                { icon: MapPin, label: "Location", value: "Nigeria", href: undefined },
              ].map((item, i) => (
                <motion.div key={item.label} variants={fadeUp} custom={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="font-semibold hover:text-primary transition-colors">{item.value}</a>
                    ) : (
                      <p className="font-semibold">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Contact Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="md:col-span-3 bg-card border border-border rounded-2xl p-8"
            >
              <motion.h3 variants={fadeUp} custom={0} className="font-display font-bold text-2xl mb-6">Send a Message</motion.h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <motion.div variants={fadeUp} custom={1}>
                  <label className="text-sm text-muted-foreground mb-1 block">Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  />
                </motion.div>
                <motion.div variants={fadeUp} custom={2}>
                  <label className="text-sm text-muted-foreground mb-1 block">Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  />
                </motion.div>
              </div>
              <motion.div variants={fadeUp} custom={3} className="mb-4">
                <label className="text-sm text-muted-foreground mb-1 block">Subject</label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                />
              </motion.div>
              <motion.div variants={fadeUp} custom={4} className="mb-6">
                <label className="text-sm text-muted-foreground mb-1 block">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
                />
              </motion.div>
              <motion.button
                variants={fadeUp}
                custom={5}
                type="submit"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity w-full justify-center"
              >
                Send Message <Send className="h-4 w-4" />
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
