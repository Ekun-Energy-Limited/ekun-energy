import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import logo from "@/assets/ekun_logo.png";

const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground">
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <img src={logo} alt="Ekun Energy" className="h-10 mb-4 brightness-0 invert" />
          <p className="text-sm text-secondary-foreground/70 leading-relaxed">
            Advancing Africa's energy transition through sustainable biofuel solutions.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-primary">Quick Links</h4>
          <div className="space-y-2 text-sm">
            <Link to="/" className="block hover:text-primary transition-colors">Home</Link>
            <Link to="/about" className="block hover:text-primary transition-colors">About Us</Link>
            <Link to="/projects" className="block hover:text-primary transition-colors">Projects</Link>
            <Link to="/sustainability" className="block hover:text-primary transition-colors">Sustainability</Link>
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-primary">Contact</h4>
          <div className="space-y-3 text-sm">
            <a href="mailto:fola@ekunenergy.com.ng" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="h-4 w-4" /> fola@ekunenergy.com.ng
            </a>
            <a href="tel:+2349058025285" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="h-4 w-4" /> +234 905 802 5285
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-primary">Location</h4>
          <p className="text-sm text-secondary-foreground/70">Nigeria</p>
        </div>
      </div>

      <div className="border-t border-secondary-foreground/10 mt-12 pt-8 text-center text-sm text-secondary-foreground/50">
        © {new Date().getFullYear()} Ekun Energy Limited. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
