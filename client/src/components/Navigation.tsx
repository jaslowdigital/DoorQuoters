import { Link, useLocation } from "wouter";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDoorsOpen, setMobileDoorsOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/services", label: "Services" },
    { path: "/about", label: "About Us" },
    { path: "/contact", label: "Contact" },
    { path: "/faq", label: "FAQ" },
  ];

  const doorCategories = [
    { path: "/doors-by-material", label: "Doors by Material" },
    { path: "/doors-by-design", label: "Doors by Design & Location" },
    { path: "/door-types", label: "Door Types & Mechanisms" },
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

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.path}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.path}
                        className={`px-4 py-2 rounded-lg hover-elevate active-elevate-2 text-sm font-medium transition ${
                          location === item.path ? "text-primary" : "text-foreground"
                        }`}
                        data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {item.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
                
                {/* Doors Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium" data-testid="button-doors-dropdown">
                    Doors
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4">
                      {doorCategories.map((category) => (
                        <li key={category.path}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={category.path}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover-elevate active-elevate-2"
                              data-testid={`link-${category.path.substring(1)}`}
                            >
                              <div className="text-sm font-medium leading-none">{category.label}</div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center gap-2 text-foreground ml-4">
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

          {/* Mobile Menu Button */}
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

        {/* Mobile Navigation */}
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

            {/* Mobile Doors Dropdown */}
            <div>
              <button
                onClick={() => setMobileDoorsOpen(!mobileDoorsOpen)}
                className="w-full text-left px-4 py-3 rounded-lg hover-elevate active-elevate-2 flex items-center justify-between"
                data-testid="button-mobile-doors-dropdown"
              >
                <span>Doors</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${mobileDoorsOpen ? "rotate-180" : ""}`} />
              </button>
              
              {mobileDoorsOpen && (
                <div className="ml-4 mt-2 space-y-2">
                  {doorCategories.map((category) => (
                    <Link key={category.path} href={category.path}>
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileDoorsOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 rounded-lg hover-elevate active-elevate-2 text-sm ${
                          location === category.path ? "bg-secondary text-secondary-foreground" : ""
                        }`}
                        data-testid={`link-mobile-${category.path.substring(1)}`}
                      >
                        {category.label}
                      </button>
                    </Link>
                  ))}
                </div>
              )}
            </div>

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
