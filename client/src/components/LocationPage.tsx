import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Phone, MapPin, DollarSign, Clock, Award, ArrowRight } from "lucide-react";
import type { LocationInfo } from "@shared/locations";
import { SEOHead } from "@/components/SEOHead";
import { getAbsoluteUrl } from "@shared/siteConfig";
import { getLocationRoute, getLocationBreadcrumbs } from "@shared/locations";
import { buildLocationSchema, buildBreadcrumbSchema } from "@shared/schemaMarkup";

// Import generated hero images
import amblerHero from "@assets/generated_images/Ambler_Victorian_door_entrance_02ddabe3.png";
import ardmoreHero from "@assets/generated_images/Ardmore_Main_Line_door_728cddb9.png";
import blueBellHero from "@assets/generated_images/Blue_Bell_executive_door_entrance_f7e505c3.png";
import conshohockenHero from "@assets/generated_images/Conshohocken_modern_door_868041c9.png";
import gladwyneHero from "@assets/generated_images/Gladwyne_luxury_door_entrance_f4bc66bf.png";
import kingOfPrussiaHero from "@assets/generated_images/King_of_Prussia_door_installation_87364261.png";
import lansdaleHero from "@assets/generated_images/Lansdale_modern_door_installation_51ce0919.png";
import norristownHero from "@assets/generated_images/Norristown_historic_door_entrance_55cd65fc.png";
import pottstownHero from "@assets/generated_images/Pottstown_suburban_door_entrance_cf94af8b.png";
import willowGroveHero from "@assets/generated_images/Willow_Grove_premium_door_a3faa026.png";

// Import default hero images for locations without specific images
import defaultHero1 from "@assets/generated_images/Default_Pennsylvania_door_installation_2f941b58.png";
import defaultHero2 from "@assets/generated_images/Montgomery_County_door_entrance_1665c717.png";

// Map location slugs to imported hero images
const heroImageMap: Record<string, string> = {
  "ambler": amblerHero,
  "ardmore": ardmoreHero,
  "blue-bell": blueBellHero,
  "conshohocken": conshohockenHero,
  "gladwyne": gladwyneHero,
  "king-of-prussia": kingOfPrussiaHero,
  "lansdale": lansdaleHero,
  "norristown": norristownHero,
  "pottstown": pottstownHero,
  "willow-grove": willowGroveHero,
};

// Default hero images array for fallback
const defaultHeroImages = [defaultHero1, defaultHero2];

interface LocationPageProps {
  location: LocationInfo;
}

export function LocationPage({ location }: LocationPageProps) {
  const locationRoute = getLocationRoute(location);
  const breadcrumbs = getLocationBreadcrumbs(location);
  const schemas = buildLocationSchema(location);
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);

  // Inject schema markup
  useEffect(() => {
    // Remove existing location schemas
    document.querySelectorAll('script[data-schema="location"]').forEach(el => el.remove());

    // Add new schemas
    const schemaScript1 = document.createElement('script');
    schemaScript1.type = 'application/ld+json';
    schemaScript1.setAttribute('data-schema', 'location');
    schemaScript1.textContent = JSON.stringify(schemas.localBusiness);
    document.head.appendChild(schemaScript1);

    const schemaScript2 = document.createElement('script');
    schemaScript2.type = 'application/ld+json';
    schemaScript2.setAttribute('data-schema', 'location');
    schemaScript2.textContent = JSON.stringify(schemas.service);
    document.head.appendChild(schemaScript2);

    const schemaScript3 = document.createElement('script');
    schemaScript3.type = 'application/ld+json';
    schemaScript3.setAttribute('data-schema', 'location');
    schemaScript3.textContent = JSON.stringify(breadcrumbSchema);
    document.head.appendChild(schemaScript3);

    return () => {
      document.querySelectorAll('script[data-schema="location"]').forEach(el => el.remove());
    };
  }, [location]);

  const pageTitle = `${location.name} Door Quotes`;
  const pageDescription = `Get 100% free door quotes in ${location.name}, ${location.county}, Pennsylvania. Professional door installation and replacement services. Steel, fiberglass, wood, patio, and french doors. Compare prices from trusted local installers.`;
  const keywords = [
    `${location.name} door quotes`,
    `door installation ${location.name}`,
    `${location.name} door replacement`,
    `${location.county} door installation`,
    "Pennsylvania door quotes",
    "free door estimates",
    `${location.name} entry doors`,
    `door installers ${location.name}`,
    `${location.name} patio doors`,
    `${location.name} french doors`
  ];

  // Get hero image from map if available, otherwise use default
  // Use a deterministic selection based on slug to ensure consistency
  const getDefaultHeroImage = (slug: string) => {
    const hash = slug.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return defaultHeroImages[hash % defaultHeroImages.length];
  };
  
  const heroImage = heroImageMap[location.slug] || getDefaultHeroImage(location.slug);
  
  // For OG image, we need the full absolute URL
  // The heroImage is a Vite asset path like "/assets/image-hash.png"
  // We use getAbsoluteUrl which handles both server and client rendering safely
  const ogImageUrl = heroImage ? getAbsoluteUrl(heroImage) : undefined;
  
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        canonical={locationRoute}
        keywords={keywords}
        ogImage={ogImageUrl}
      />

      {/* Hero Section with Background Image */}
      <section 
        className="relative bg-card py-16 md:py-24 border-b border-border"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-testid="hero-section"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-4xl">
            {/* Breadcrumbs */}
            <nav className="mb-6 text-sm text-white/90" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.4)' }} data-testid="breadcrumbs">
              {breadcrumbs.map((crumb, index) => (
                <span key={crumb.path}>
                  {index > 0 && <span className="mx-2">/</span>}
                  {index === breadcrumbs.length - 1 ? (
                    <span className="text-white font-medium">{crumb.label}</span>
                  ) : (
                    <Link href={crumb.path} className="hover:text-white transition">
                      {crumb.label}
                    </Link>
                  )}
                </span>
              ))}
            </nav>

            {/* H1 - Primary Heading */}
            <h1 
              className="font-serif text-4xl md:text-6xl font-bold mb-6 text-white" 
              style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
              data-testid="heading-main"
            >
              {location.name} Door Quotes
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.4)' }} data-testid="text-hero-intro">
              Get 100% free door installation quotes in {location.name}, {location.county}. 
              Professional door replacement services for all door types. Compare prices and save.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/quote">
                <Button 
                  size="lg" 
                  className="bg-primary border-primary text-primary-foreground hover:text-primary-foreground"
                  data-testid="button-get-free-quote"
                >
                  Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                data-testid="button-call-now"
              >
                <Phone className="mr-2 h-5 w-5" />
                (215) 986-2170
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* H2 - Why Choose Door Quoters Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="heading-why-choose">
            Why Choose Door Quoters in {location.name}?
          </h2>
          <p className="text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">
            We connect homeowners in {location.name} with trusted door installation professionals. 
            Get competitive quotes and exceptional service.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card data-testid="card-feature-free-quotes">
              <CardContent className="p-6 text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                {/* H3 - Feature Subheading */}
                <h3 className="font-serif text-xl font-bold mb-2" data-testid="heading-feature-free">
                  100% Free Quotes
                </h3>
                <p className="text-muted-foreground">
                  No hidden fees or obligations. Get accurate pricing for your {location.name} door project.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-feature-local">
              <CardContent className="p-6 text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                {/* H3 - Feature Subheading */}
                <h3 className="font-serif text-xl font-bold mb-2" data-testid="heading-feature-local">
                  Local {location.county} Experts
                </h3>
                <p className="text-muted-foreground">
                  Work with experienced installers who know {location.name} homes and building codes.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-feature-fast">
              <CardContent className="p-6 text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                {/* H3 - Feature Subheading */}
                <h3 className="font-serif text-xl font-bold mb-2" data-testid="heading-feature-fast">
                  Fast Response Time
                </h3>
                <p className="text-muted-foreground">
                  Get your {location.name} door quote within minutes. Schedule installation quickly.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-feature-quality">
              <CardContent className="p-6 text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                {/* H3 - Feature Subheading */}
                <h3 className="font-serif text-xl font-bold mb-2" data-testid="heading-feature-quality">
                  Quality Guaranteed
                </h3>
                <p className="text-muted-foreground">
                  All installers are licensed and insured. Quality workmanship guaranteed.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* H2 - Services Available Section */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="heading-services">
            Door Installation Services in {location.name}
          </h2>
          <p className="text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">
            We provide free quotes for all types of door installation and replacement services throughout {location.geoMeta.metroArea}.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card data-testid="card-service-entry-doors">
              <CardContent className="p-8">
                {/* H3 - Service Category */}
                <h3 className="font-serif text-2xl font-bold mb-4" data-testid="heading-service-entry">
                  Entry & Front Doors
                </h3>
                {/* H4 - Service Details */}
                <h4 className="text-lg font-semibold mb-3 text-muted-foreground" data-testid="heading-entry-types">
                  Available Door Types:
                </h4>
                <ul className="space-y-3 mb-4">
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Steel entry doors - Security and durability for {location.name} homes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Fiberglass doors - Energy-efficient and low maintenance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Wood doors - Classic beauty and craftsmanship</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Custom entry doors - Personalized designs</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="card-service-patio-doors">
              <CardContent className="p-8">
                {/* H3 - Service Category */}
                <h3 className="font-serif text-2xl font-bold mb-4" data-testid="heading-service-patio">
                  Patio & French Doors
                </h3>
                {/* H4 - Service Details */}
                <h4 className="text-lg font-semibold mb-3 text-muted-foreground" data-testid="heading-patio-types">
                  Popular Options:
                </h4>
                <ul className="space-y-3 mb-4">
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Sliding patio doors - Space-saving design</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>French doors - Elegant indoor-outdoor connection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Bi-fold doors - Maximum opening width</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Energy Star rated - Lower utility bills</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="card-service-storm-doors">
              <CardContent className="p-8">
                {/* H3 - Service Category */}
                <h3 className="font-serif text-2xl font-bold mb-4" data-testid="heading-service-storm">
                  Storm & Screen Doors
                </h3>
                {/* H4 - Service Details */}
                <h4 className="text-lg font-semibold mb-3 text-muted-foreground" data-testid="heading-storm-benefits">
                  Protection & Ventilation:
                </h4>
                <ul className="space-y-3 mb-4">
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Storm doors - Added protection from {location.county} weather</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Screen doors - Fresh air circulation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Retractable screens - Versatile options</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Security storm doors - Enhanced safety</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="card-service-interior-doors">
              <CardContent className="p-8">
                {/* H3 - Service Category */}
                <h3 className="font-serif text-2xl font-bold mb-4" data-testid="heading-service-interior">
                  Interior & Specialty Doors
                </h3>
                {/* H4 - Service Details */}
                <h4 className="text-lg font-semibold mb-3 text-muted-foreground" data-testid="heading-interior-types">
                  Complete Solutions:
                </h4>
                <ul className="space-y-3 mb-4">
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Interior doors - Bedroom, bathroom, closet</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Barn doors - Modern sliding door style</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Pocket doors - Space-saving interior solution</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span>Fire-rated doors - Safety compliance</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* H2 - Service Area Highlights */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="heading-service-area">
            Serving {location.name} & Surrounding Areas
          </h2>
          <p className="text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">
            {location.geoMeta.metroArea} door installation experts serving {location.county} communities.
          </p>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              {/* H3 - Local Service Details */}
              <h3 className="font-serif text-2xl font-bold mb-6" data-testid="heading-local-expertise">
                Local {location.name} Door Installation Expertise
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  {/* H4 - Community Features */}
                  <h4 className="text-lg font-semibold mb-3" data-testid="heading-community-features">
                    Community Characteristics:
                  </h4>
                  <ul className="space-y-2">
                    {location.serviceAreaHighlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  {/* H4 - Service Coverage */}
                  <h4 className="text-lg font-semibold mb-3" data-testid="heading-zip-coverage">
                    ZIP Codes Served:
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    {location.zipCodes.join(", ")}
                  </p>

                  {/* H4 - Region Info */}
                  <h4 className="text-lg font-semibold mb-3" data-testid="heading-region-info">
                    Region:
                  </h4>
                  <p className="text-muted-foreground">
                    {location.geoMeta.region}
                  </p>
                  {location.geoMeta.neighborhoods && (
                    <>
                      {/* H5 - Neighborhoods */}
                      <h5 className="text-base font-semibold mb-2 mt-4" data-testid="heading-neighborhoods">
                        Neighborhoods:
                      </h5>
                      <p className="text-muted-foreground text-sm">
                        {location.geoMeta.neighborhoods.join(", ")}
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="border-t pt-6">
                {/* H4 - Pricing Information */}
                <h4 className="text-lg font-semibold mb-3" data-testid="heading-pricing-info">
                  {location.name} Door Installation Pricing:
                </h4>
                <p className="text-muted-foreground mb-4">
                  Door installation costs in {location.name} vary based on door type, size, and complexity. 
                  Our free quote calculator provides accurate pricing customized for {location.county} projects.
                </p>
                
                {/* H5 - Pricing Factors */}
                <h5 className="text-base font-semibold mb-2" data-testid="heading-pricing-factors">
                  Factors Affecting Your Quote:
                </h5>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">Door material (steel, fiberglass, wood)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">Energy efficiency rating</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">Hardware and lock upgrades</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">Installation complexity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">Custom sizing requirements</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* H2 - FAQ Section */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="heading-faq">
            {location.name} Door Installation FAQs
          </h2>
          <p className="text-lg text-muted-foreground mb-12 text-center">
            Common questions about door installation in {location.name}, {location.stateAbbr}
          </p>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                {/* H3 - FAQ Question */}
                <h3 className="font-semibold text-lg mb-3" data-testid="heading-faq-1">
                  How much does door installation cost in {location.name}?
                </h3>
                {/* H6 - FAQ Answer Detail */}
                <h6 className="text-sm font-medium text-muted-foreground mb-2" data-testid="heading-faq-1-detail">
                  Typical Price Ranges:
                </h6>
                <p className="text-muted-foreground">
                  Door installation costs in {location.name} typically range from $800 to $3,000+ depending on door type, 
                  materials, and installation complexity. Use our free quote calculator for an accurate estimate specific to your project.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                {/* H3 - FAQ Question */}
                <h3 className="font-semibold text-lg mb-3" data-testid="heading-faq-2">
                  What door types are best for {location.name} homes?
                </h3>
                {/* H6 - FAQ Answer Detail */}
                <h6 className="text-sm font-medium text-muted-foreground mb-2" data-testid="heading-faq-2-detail">
                  Recommended Options:
                </h6>
                <p className="text-muted-foreground">
                  For {location.county} climate and architecture, we recommend energy-efficient steel or fiberglass doors for security and 
                  insulation. Wood doors are popular for traditional homes, while modern homes benefit from contemporary glass designs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                {/* H3 - FAQ Question */}
                <h3 className="font-semibold text-lg mb-3" data-testid="heading-faq-3">
                  How long does door installation take?
                </h3>
                {/* H6 - FAQ Answer Detail */}
                <h6 className="text-sm font-medium text-muted-foreground mb-2" data-testid="heading-faq-3-detail">
                  Installation Timeline:
                </h6>
                <p className="text-muted-foreground">
                  Most {location.name} door installations are completed in 3-6 hours for a single door. 
                  Complex installations or custom doors may require additional time. Your installer will provide a specific timeline.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                {/* H3 - FAQ Question */}
                <h3 className="font-semibold text-lg mb-3" data-testid="heading-faq-4">
                  Do I need a permit for door replacement in {location.name}?
                </h3>
                {/* H6 - FAQ Answer Detail */}
                <h6 className="text-sm font-medium text-muted-foreground mb-2" data-testid="heading-faq-4-detail">
                  Permit Requirements:
                </h6>
                <p className="text-muted-foreground">
                  Permit requirements vary by location in {location.county}. Most standard door replacements don't require permits, 
                  but structural changes may. Your installer will advise on local building codes and permit needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6" data-testid="heading-cta">
            Ready to Get Your Free {location.name} Door Quote?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Join hundreds of satisfied {location.name} homeowners who have upgraded their doors with Door Quoters.
            Get your free quote in minutes.
          </p>
          <Link href="/quote">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 hover:text-primary"
              data-testid="button-final-cta"
            >
              Calculate Your Free Quote <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
