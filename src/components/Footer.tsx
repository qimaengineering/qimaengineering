import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "../assets/Logo.png";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="container-tight grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-display text-lg font-bold">
            <img src={Logo} alt="QimaEngineering Logo" className="h-10 w-auto" />
            <span>Qima Engineering</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/70">
            Architecture, engineering and consultancy services delivering crafted,
            sustainable spaces — built on decades of industry expertise.
          </p>
          <div className="mt-6 space-y-2 text-sm text-primary-foreground/80">
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /><span>Noida, India</span></p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4" /><span>info@qimaengineering.com</span></p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4" /><span>contact@qimaengineering.com</span></p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4" /><span>+91 9690265562</span></p>
          </div>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-accent-soft">About</Link></li>
            <li><Link to="/team" className="hover:text-accent-soft">Team</Link></li>
            <li><Link to="/careers" className="hover:text-accent-soft">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-accent-soft">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">Work</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/services" className="hover:text-accent-soft">Services</Link></li>
            <li><Link to="/projects" className="hover:text-accent-soft">Projects</Link></li>
            <li><Link to="/process" className="hover:text-accent-soft">Process</Link></li>
            <li><Link to="/contact#demo" className="hover:text-accent-soft">Request a Demo</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-tight flex flex-col items-center justify-between gap-2 py-5 text-xs text-primary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Qima Engineering. All rights reserved.</p>
          <p>qimaengineering.com</p>
        </div>
      </div>
    </footer>
  );
}
