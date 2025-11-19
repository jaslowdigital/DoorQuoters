import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import { getLocationRoute } from "@shared/locations";
import { SITE_ADDRESS } from "@shared/siteConfig";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4 text-foreground">Door Quoters</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Professional door installation and replacement services for your home or business.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-foreground">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-primary transition">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-foreground">Door Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/doors-by-material" className="text-muted-foreground hover:text-primary transition">
                  Doors by Material
                </Link>
              </li>
              <li>
                <Link href="/doors-by-design" className="text-muted-foreground hover:text-primary transition">
                  Doors by Design
                </Link>
              </li>
              <li>
                <Link href="/door-types" className="text-muted-foreground hover:text-primary transition">
                  Door Types
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="text-muted-foreground hover:text-primary transition">
                  Site Map
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-foreground">Montgomery County</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/pennsylvania/montgomery-county" 
                  className="text-muted-foreground hover:text-primary transition font-medium"
                >
                  All Locations (76)
                </Link>
              </li>
              <li>
                <Link 
                  href={getLocationRoute({ slug: "king-of-prussia" } as any)} 
                  className="text-muted-foreground hover:text-primary transition"
                >
                  King of Prussia
                </Link>
              </li>
              <li>
                <Link 
                  href={getLocationRoute({ slug: "norristown" } as any)} 
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Norristown
                </Link>
              </li>
              <li>
                <Link 
                  href={getLocationRoute({ slug: "lansdale" } as any)} 
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Lansdale
                </Link>
              </li>
              <li>
                <Link 
                  href={getLocationRoute({ slug: "pottstown" } as any)} 
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Pottstown
                </Link>
              </li>
              <li>
                <Link 
                  href={getLocationRoute({ slug: "willow-grove" } as any)} 
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Willow Grove
                </Link>
              </li>
              <li>
                <Link 
                  href={getLocationRoute({ slug: "conshohocken" } as any)} 
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Conshohocken
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-foreground">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                <a href="tel:2159862170" className="text-muted-foreground hover:text-primary transition">(215) 986-2170</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                <a href="mailto:info@doorquoters.com" className="text-muted-foreground hover:text-primary transition">info@doorquoters.com</a>
              </li>
              <li className="flex items-start gap-3" data-testid="footer-address">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-1 text-primary" />
                <span className="text-muted-foreground">
                  {SITE_ADDRESS.street}<br />
                  {SITE_ADDRESS.city}, {SITE_ADDRESS.state} {SITE_ADDRESS.zip}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <p>&copy; {currentYear} Door Quoters. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
