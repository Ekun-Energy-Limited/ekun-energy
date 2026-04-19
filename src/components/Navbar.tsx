import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "@/assets/ekun_logo.png";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const linkClass = (path: string) =>
    `transition-colors duration-200 ${isActive(path) ? "text-primary font-semibold" : "text-foreground hover:text-primary"}`;

  return (
    <nav className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-20 px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Ekun Energy" className="h-12" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className={linkClass("/")}>Home</Link>

          {/* About Dropdown */}
          <div className="relative group">
            <button
              className={`flex items-center gap-1 transition-colors duration-200 ${
                isActive("/about") || isActive("/team") ? "text-primary font-semibold" : "text-foreground hover:text-primary"
              }`}
            >
              About <ChevronDown className="h-4 w-4" />
            </button>
            <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-card border border-border rounded-lg shadow-lg py-2 min-w-[160px]">
                <Link to="/about" className="block px-4 py-2 hover:bg-muted transition-colors">Our Story</Link>
                <Link to="/team" className="block px-4 py-2 hover:bg-muted transition-colors">Our Team</Link>
              </div>
            </div>
          </div>

          <Link to="/projects" className={linkClass("/projects")}>Projects</Link>
          <Link to="/sustainability" className={linkClass("/sustainability")}>Sustainability</Link>
          <Link to="/contact" className={linkClass("/contact")}>
            <span className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity">
              Contact Us
            </span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card border-t border-border px-4 pb-6 space-y-1">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block py-3 border-b border-border">Home</Link>
          <button onClick={() => setAboutOpen(!aboutOpen)} className="flex items-center justify-between w-full py-3 border-b border-border">
            About <ChevronDown className={`h-4 w-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
          </button>
          {aboutOpen && (
            <div className="pl-4 space-y-1">
              <Link to="/about" onClick={() => setMobileOpen(false)} className="block py-2 text-muted-foreground">Our Story</Link>
              <Link to="/team" onClick={() => setMobileOpen(false)} className="block py-2 text-muted-foreground">Our Team</Link>
            </div>
          )}
          <Link to="/projects" onClick={() => setMobileOpen(false)} className="block py-3 border-b border-border">Projects</Link>
          <Link to="/sustainability" onClick={() => setMobileOpen(false)} className="block py-3 border-b border-border">Sustainability</Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)} className="block py-3">
            <span className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg inline-block">Contact Us</span>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
