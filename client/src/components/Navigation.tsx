import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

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

  return (
    <nav className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center space-x-2 hover-elevate active-elevate-2 px-3 py-2 rounded-lg -ml-3">
            <div className="font-serif text-2xl md:text-3xl font-bold">
              Door Quoters
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <Button
                  variant={location === item.path ? "secondary" : "ghost"}
                  className="text-primary-foreground hover:text-primary-foreground"
                  data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="text-primary-foreground hover:text-primary-foreground"
                  data-testid="button-nav-doors"
                >
                  Doors <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" data-testid="dropdown-doors">
                <DropdownMenuItem asChild>
                  <Link href="/doors-by-material" className="w-full cursor-pointer" data-testid="link-doors-material">
                    Doors by Material
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/doors-by-design" className="w-full cursor-pointer" data-testid="link-doors-design">
                    Doors by Design
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/door-types" className="w-full cursor-pointer" data-testid="link-doors-types">
                    Door Types & Mechanisms
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/about-doors" className="w-full cursor-pointer" data-testid="link-about-doors">
                    About Doors
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/quote">
              <Button
                variant="default"
                className="ml-4 bg-accent border-accent-border text-accent-foreground hover:text-accent-foreground"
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
            
            <div>
              <button
                onClick={() => setMobileDoorsOpen(!mobileDoorsOpen)}
                className="w-full text-left px-4 py-3 rounded-lg hover-elevate active-elevate-2 flex items-center justify-between"
                data-testid="button-mobile-doors"
              >
                Doors
                <ChevronDown className={`h-4 w-4 transition-transform ${mobileDoorsOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileDoorsOpen && (
                <div className="ml-4 mt-1 space-y-1">
                  <Link href="/doors-by-material">
                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full text-left px-4 py-2 rounded-lg hover-elevate active-elevate-2 text-sm"
                      data-testid="link-mobile-doors-material"
                    >
                      Doors by Material
                    </button>
                  </Link>
                  <Link href="/doors-by-design">
                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full text-left px-4 py-2 rounded-lg hover-elevate active-elevate-2 text-sm"
                      data-testid="link-mobile-doors-design"
                    >
                      Doors by Design
                    </button>
                  </Link>
                  <Link href="/door-types">
                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full text-left px-4 py-2 rounded-lg hover-elevate active-elevate-2 text-sm"
                      data-testid="link-mobile-doors-types"
                    >
                      Door Types & Mechanisms
                    </button>
                  </Link>
                  <Link href="/about-doors">
                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full text-left px-4 py-2 rounded-lg hover-elevate active-elevate-2 text-sm"
                      data-testid="link-mobile-about-doors"
                    >
                      About Doors
                    </button>
                  </Link>
                </div>
              )}
            </div>

            <Link href="/quote">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-left px-4 py-3 rounded-lg bg-accent text-accent-foreground hover-elevate active-elevate-2 mt-2"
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
