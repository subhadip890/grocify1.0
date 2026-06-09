import { Instagram, Twitter, Linkedin, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const footerLinks = {
    company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Press", href: "#" },
    ],
    support: [
      { name: "Help Center", href: "#" },
      { name: "Safety", href: "#" },
      { name: "Partner With Us", href: "#" },
      { name: "FAQs", href: "#" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Refund Policy", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Facebook, href: "#", label: "Facebook" },
  ];

  return (
    <footer className="bg-foreground text-background py-12 hidden md:block">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">G</span>
              </div>
              <span className="text-xl font-bold text-background">Grocefy</span>
            </Link>
            <p className="text-background/70 mb-4 max-w-sm text-sm">
              Groceries, food & essentials delivered fast from stores and restaurants near you.
            </p>
            <div className="space-y-2 text-sm">
              <a href="mailto:hello@grocefy.app" className="flex items-center gap-2 text-background/70 hover:text-background transition-colors">
                <Mail className="w-4 h-4" /> hello@grocefy.app
              </a>
              <a href="tel:+911234567890" className="flex items-center gap-2 text-background/70 hover:text-background transition-colors">
                <Phone className="w-4 h-4" /> +91 12345 67890
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-3 text-sm">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((l) => (
                <li key={l.name}><a href={l.href} className="text-background/60 hover:text-background transition-colors text-sm">{l.name}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3 text-sm">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((l) => (
                <li key={l.name}><a href={l.href} className="text-background/60 hover:text-background transition-colors text-sm">{l.name}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3 text-sm">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((l) => (
                <li key={l.name}><a href={l.href} className="text-background/60 hover:text-background transition-colors text-sm">{l.name}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-xs">© {new Date().getFullYear()} Grocefy. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors group">
                <s.icon className="w-4 h-4 text-background/70 group-hover:text-primary-foreground transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
