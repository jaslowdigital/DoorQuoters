import { useState, useMemo, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { montgomeryCountyLocations, getLocationRoute } from "@shared/locations";
import type { LocationInfo } from "@shared/locations";

// Group locations alphabetically
function groupLocationsByAlphabet(locations: LocationInfo[]) {
  const groups: Record<string, LocationInfo[]> = {};
  
  locations.forEach(location => {
    const firstLetter = location.name[0].toUpperCase();
    if (!groups[firstLetter]) {
      groups[firstLetter] = [];
    }
    groups[firstLetter].push(location);
  });
  
  // Sort each group
  Object.keys(groups).forEach(letter => {
    groups[letter].sort((a, b) => a.name.localeCompare(b.name));
  });
  
  return groups;
}

export default function MontgomeryCounty() {
  const [searchQuery, setSearchQuery] = useState("");
  
  // Filter locations based on search
  const filteredLocations = useMemo(() => {
    if (!searchQuery.trim()) {
      return montgomeryCountyLocations;
    }
    
    const query = searchQuery.toLowerCase();
    return montgomeryCountyLocations.filter(location => 
      location.name.toLowerCase().includes(query) ||
      location.zipCodes.some(zip => zip.includes(query))
    );
  }, [searchQuery]);
  
  const groupedLocations = useMemo(() => 
    groupLocationsByAlphabet(filteredLocations),
    [filteredLocations]
  );
  
  const alphabetLetters = useMemo(() => 
    Object.keys(groupedLocations).sort(),
    [groupedLocations]
  );
  
  // Popular locations (first 6 with hero images)
  const popularLocations = [
    montgomeryCountyLocations.find(l => l.slug === "king-of-prussia")!,
    montgomeryCountyLocations.find(l => l.slug === "norristown")!,
    montgomeryCountyLocations.find(l => l.slug === "lansdale")!,
    montgomeryCountyLocations.find(l => l.slug === "pottstown")!,
    montgomeryCountyLocations.find(l => l.slug === "conshohocken")!,
    montgomeryCountyLocations.find(l => l.slug === "willow-grove")!,
  ];
  
  // Inject ItemList schema
  useEffect(() => {
    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Montgomery County Door Installation Locations",
      "description": "Door installation and replacement services available in all Montgomery County, PA municipalities",
      "numberOfItems": montgomeryCountyLocations.length,
      "itemListElement": montgomeryCountyLocations.map((location, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Place",
          "name": `${location.name} Door Installation`,
          "url": `https://doorquoters.com${getLocationRoute(location)}`,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": location.name,
            "addressRegion": "PA",
            "addressCountry": "US",
            "postalCode": location.zipCodes[0]
          }
        }
      }))
    };
    
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.setAttribute('data-schema', 'montgomery-county');
    schemaScript.textContent = JSON.stringify(itemListSchema);
    document.head.appendChild(schemaScript);
    
    return () => {
      document.querySelectorAll('script[data-schema="montgomery-county"]').forEach(el => el.remove());
    };
  }, []);
  
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Montgomery County Door Installation Quotes | Door Quoters"
        description="Professional door installation and replacement services throughout Montgomery County, PA. Serving all 76 municipalities with free quotes, expert installation, and guaranteed satisfaction. Steel, fiberglass, wood, patio, and french doors available."
        canonical="https://doorquoters.com/pennsylvania/montgomery-county"
        keywords={[
          "Montgomery County door installation",
          "Montgomery County door replacement",
          "Pennsylvania door quotes",
          "door installers Montgomery County PA",
          "entry door installation Montgomery County",
          "patio door replacement Montgomery County"
        ]}
      />
      
      {/* Hero Section */}
      <section className="bg-card py-16 md:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-4xl">
            {/* Breadcrumbs */}
            <nav className="mb-6 text-sm text-muted-foreground" data-testid="breadcrumbs">
              <Link href="/" className="hover:text-foreground transition">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/pennsylvania" className="hover:text-foreground transition">
                Pennsylvania
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground font-medium">Montgomery County</span>
            </nav>
            
            {/* H1 - Primary Heading */}
            <h1 
              className="font-serif text-4xl md:text-6xl font-bold mb-6 text-foreground" 
              data-testid="heading-main"
            >
              Montgomery County Door Installation
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-hero-intro">
              Professional door installation and replacement services throughout Montgomery County, Pennsylvania. 
              Serving all 76 municipalities with free quotes and expert installation.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/quote">
                <Button 
                  size="lg"
                  data-testid="button-get-free-quote"
                >
                  Get Free Quote
                </Button>
              </Link>
              <a href="tel:2159862170">
                <Button 
                  size="lg" 
                  variant="outline"
                  data-testid="button-call-now"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  (215) 986-2170
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
      
      {/* County Coverage Stats */}
      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
            <Card data-testid="stat-municipalities">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">76</div>
                <div className="text-sm text-muted-foreground">Municipalities Served</div>
              </CardContent>
            </Card>
            
            <Card data-testid="stat-coverage">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">County Coverage</div>
              </CardContent>
            </Card>
            
            <Card data-testid="stat-quotes">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">FREE</div>
                <div className="text-sm text-muted-foreground">No-Obligation Quotes</div>
              </CardContent>
            </Card>
            
            <Card data-testid="stat-satisfaction">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">99.97%</div>
                <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Popular Locations */}
      <section className="py-12 md:py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-foreground" data-testid="heading-popular">
            Popular Locations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularLocations.map(location => (
              <Link key={location.slug} href={getLocationRoute(location)}>
                <Card className="hover-elevate active-elevate-2 cursor-pointer h-full" data-testid={`card-location-${location.slug}`}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-xl mb-3 text-foreground">
                      {location.name}
                    </h3>
                    
                    <div className="flex items-start gap-2 text-sm text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span>ZIP: {location.zipCodes.join(", ")}</span>
                    </div>
                    
                    <div className="space-y-2">
                      {location.serviceAreaHighlights.slice(0, 2).map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      variant="outline" 
                      className="w-full mt-4"
                      data-testid={`button-view-${location.slug}`}
                    >
                      View {location.name} Quotes
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* All Locations Search & List */}
      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-foreground" data-testid="heading-all-locations">
            All Montgomery County Locations ({filteredLocations.length}{searchQuery ? ` of ${montgomeryCountyLocations.length}` : ''})
          </h2>
          
          {/* Search */}
          <div className="mb-8 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by city or ZIP code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-locations"
              />
            </div>
          </div>
          
          {/* Alphabet Navigation */}
          {!searchQuery && (
            <div className="flex flex-wrap gap-2 mb-8" data-testid="alphabet-navigation">
              {alphabetLetters.map(letter => (
                <a 
                  key={letter}
                  href={`#letter-section-${letter}`}
                  className="text-sm font-medium text-primary hover:underline"
                  data-testid={`link-letter-${letter}`}
                >
                  {letter}
                </a>
              ))}
            </div>
          )}
          
          {/* Location Groups */}
          <div className="space-y-8">
            {alphabetLetters.map(letter => (
              <div key={letter} id={`letter-section-${letter}`} data-testid={`group-${letter}`}>
                <h3 className="text-2xl font-bold mb-4 text-foreground border-b border-border pb-2">
                  {letter}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupedLocations[letter].map(location => (
                    <Link key={location.slug} href={getLocationRoute(location)}>
                      <Card className="hover-elevate active-elevate-2 cursor-pointer" data-testid={`card-location-${location.slug}`}>
                        <CardContent className="p-4">
                          <div className="font-semibold text-foreground mb-2">
                            {location.name}
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mb-2">
                            {location.zipCodes.map(zip => (
                              <Badge key={zip} variant="secondary" className="text-xs">
                                {zip}
                              </Badge>
                            ))}
                          </div>
                          
                          <p className="text-sm text-muted-foreground">
                            {location.serviceAreaHighlights[0]}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {filteredLocations.length === 0 && (
            <div className="text-center py-12" data-testid="text-no-results">
              <p className="text-muted-foreground text-lg">
                No locations found matching "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      </section>
      
      {/* Service Areas CTA */}
      <section className="py-12 md:py-16 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground" data-testid="heading-cta">
            Ready to Get Your Free Door Quote?
          </h2>
          
          <p className="text-xl text-muted-foreground mb-8">
            Select your town above or get started with our quick quote calculator
          </p>
          
          <Link href="/quote">
            <Button size="lg" data-testid="button-get-quote-cta">
              Get Free Quote Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
