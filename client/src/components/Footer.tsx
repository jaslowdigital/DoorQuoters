import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          <div className="lg:col-span-2">
            <h3 className="font-serif text-2xl font-bold mb-4">Door Quoters</h3>
            <p className="text-primary-foreground/80 leading-relaxed mb-6">
              Professional door installation and replacement services for your home or business. Get your free quote today!
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-primary-foreground/80">(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-primary-foreground/80">info@doorquoters.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-1" />
                <span className="text-primary-foreground/80">
                  123 Main Street<br />
                  Anytown, USA 12345
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Door Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/doors-by-material" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  By Material
                </Link>
              </li>
              <li>
                <Link href="/doors-by-design" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  By Design
                </Link>
              </li>
              <li>
                <Link href="/door-types" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Door Types
                </Link>
              </li>
              <li>
                <Link href="/about-doors" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  About Doors
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Site Map
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy-policy" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-primary-foreground/80 hover:text-primary-foreground transition">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/80">
          <p>&copy; {currentYear} Door Quoters. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
