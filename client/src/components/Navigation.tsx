import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/services", label: "Services" },
    { path: "/about", label: "About Us" },
    { path: "/contact", label: "Contact" },
    { path: "/faq", label: "FAQ" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center hover-elevate active-elevate-2 px-3 py-2 rounded-lg -ml-3">
            <div className="font-serif text-2xl md:text-3xl font-bold text-foreground">
              Door Quoters
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 text-foreground">
              <Phone className="h-5 w-5" />
              <a href="tel:5551234567" className="text-lg font-semibold hover:text-primary transition">
                (555) 123-4567
              </a>
            </div>
            
            <Link href="/quote">
              <Button
                variant="default"
                size="lg"
                data-testid="button-nav-free-quote"
              >
                Get Free Quote
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden p-2 hover-elevate active-elevate-2 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full text-left px-4 py-3 rounded-lg hover-elevate active-elevate-2 ${
                    location === item.path ? "bg-secondary text-secondary-foreground" : ""
                  }`}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </button>
              </Link>
            ))}

            <div className="flex items-center gap-2 px-4 py-3 text-foreground">
              <Phone className="h-5 w-5" />
              <a href="tel:5551234567" className="font-semibold">
                (555) 123-4567
              </a>
            </div>

            <Link href="/quote">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-left px-4 py-3 rounded-lg bg-primary text-primary-foreground hover-elevate active-elevate-2 mt-2"
                data-testid="button-mobile-free-quote"
              >
                Get Free Quote
              </button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
