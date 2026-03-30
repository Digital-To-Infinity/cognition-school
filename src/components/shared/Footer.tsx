import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/cognition-logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t border-primary/10 pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="Cognition School" className="h-20 w-auto object-contain" />
            </Link>
            <p className="text-base font-semibold text-foreground/80 leading-relaxed max-w-xs">
              Nurturing future leaders through science, arts, and values. The most secure and
              advanced early childhood environment in Navi Mumbai.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground/80 text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "About", path: "/about" },
                { name: "Programs", path: "/programs" },
                { name: "Admissions", path: "/admission" },
                { name: "Gallery", path: "/gallery" },
                { name: "Management", path: "/management" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-base font-medium text-muted-foreground hover:text-[#E31E24] hover:translate-x-1 transition-all inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-heading font-semibold text-foreground/80 text-lg mb-6">Our Programs</h4>
            <ul className="space-y-3">
              {[
                { name: "Play Group (1.5-2.5 yrs)", id: "playgroup" },
                { name: "Nursery (2.5-3.5 yrs)", id: "nursery" },
                { name: "Junior KG (3.5-4.5 yrs)", id: "juniorkG" },
                { name: "Senior KG (4.5-5.5 yrs)", id: "seniorkG" },
              ].map((program) => (
                <li key={program.id}>
                  <Link
                    to={`/programs?program=${program.id}`}
                    className="text-base font-medium text-muted-foreground hover:text-[#E31E24] transition-colors inline-block"
                  >
                    {program.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-foreground/80 text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <span className="text-base text-muted-foreground leading-tight mt-1.5">
                  CHS Plot 24, Goodwill Paradise, Opp.- Gharkul Society, Gharkul, Sector - 15, Kharghar, Navi Mumbai, Maharashtra - 410210
                </span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <a href="tel:+917710081204" className="text-base text-muted-foreground hover:text-[#E31E24] transition-colors">
                  +91 77100 81204
                </a>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <a href="mailto:cognitionschool.kharghar@gmail.com" className="text-base text-muted-foreground hover:text-[#E31E24] transition-colors">
                  cognitionschool.kharghar@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/10 flex justify-center items-center gap-4">
          <p className="text-base text-muted-foreground font-medium">
            © {new Date().getFullYear()} Cognition School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
