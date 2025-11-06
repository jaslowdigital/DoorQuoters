import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DoorOpen, Shield, Zap, Award } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { SITE_ROUTES } from "@shared/siteConfig";

export default function AboutDoors() {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="About Doors"
        description="Everything you need to know about choosing, installing, and maintaining the perfect doors. Learn about door materials, security features, energy efficiency, and styles."
        canonical={SITE_ROUTES.aboutDoors}
        keywords={["door information", "choosing doors", "door materials", "door security", "door energy efficiency"]}
      />
      
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6" data-testid="heading-about-doors">
            About Doors
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl leading-relaxed">
            Everything you need to know about choosing, installing, and maintaining the perfect doors for your home or business
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-serif text-4xl font-bold mb-6">Understanding Door Selection</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Choosing the right door for your property is more than just picking something that looks good. The perfect door combines aesthetics, functionality, security, and energy efficiency to meet your specific needs and budget.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 not-prose">
              <Card>
                <CardContent className="p-6">
                  <div className="bg-accent/10 rounded-lg p-3 w-fit mb-4">
                    <DoorOpen className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3">Door Materials</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    From traditional wood to modern fiberglass and steel, each material offers unique benefits. Wood provides classic beauty, fiberglass offers low maintenance, and steel delivers maximum security.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="bg-accent/10 rounded-lg p-3 w-fit mb-4">
                    <Shield className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3">Security Features</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Modern doors incorporate advanced security features including multi-point locking systems, reinforced frames, and impact-resistant construction to keep your property safe.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="bg-accent/10 rounded-lg p-3 w-fit mb-4">
                    <Zap className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3">Energy Efficiency</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Energy-efficient doors with proper insulation and weather stripping can significantly reduce heating and cooling costs while improving home comfort year-round.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="bg-accent/10 rounded-lg p-3 w-fit mb-4">
                    <Award className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3">Professional Installation</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Proper installation is crucial for door performance. Professional installation ensures proper fit, weatherproofing, and long-term reliability.
                  </p>
                </CardContent>
              </Card>
            </div>

            <h2 className="font-serif text-4xl font-bold mb-6">Door Categories</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Doors can be categorized in several ways to help you find exactly what you need:
            </p>

            <div className="space-y-6 mb-12">
              <Card className="bg-muted">
                <CardContent className="p-6">
                  <h3 className="font-serif text-2xl font-bold mb-3">By Material</h3>
                  <p className="text-muted-foreground mb-4">
                    Choose from wood, steel, fiberglass, glass, plastic, and specialized materials like security doors or vault doors. Each material has unique properties suited for different applications.
                  </p>
                  <Link href="/doors-by-material">
                    <Button variant="outline" data-testid="button-browse-materials">
                      Browse by Material
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-muted">
                <CardContent className="p-6">
                  <h3 className="font-serif text-2xl font-bold mb-3">By Design & Location</h3>
                  <p className="text-muted-foreground mb-4">
                    Front doors, back doors, patio doors, garage doors, and more. Each location requires specific features and styling to match your property's architecture.
                  </p>
                  <Link href="/doors-by-design">
                    <Button variant="outline" data-testid="button-browse-designs">
                      Browse by Design
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-muted">
                <CardContent className="p-6">
                  <h3 className="font-serif text-2xl font-bold mb-3">By Operating Mechanism</h3>
                  <p className="text-muted-foreground mb-4">
                    French doors, sliding doors, pivot doors, bi-fold doors, and many others. The operating mechanism affects both aesthetics and functionality.
                  </p>
                  <Link href="/door-types">
                    <Button variant="outline" data-testid="button-browse-types">
                      Browse Door Types
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            <h2 className="font-serif text-4xl font-bold mb-6">Why Quality Matters</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              A quality door is an investment that pays dividends for years to come. Here's why choosing the right door matters:
            </p>

            <ul className="space-y-3 mb-12 text-lg">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Security:</strong> Your door is your first line of defense against intrusion. Quality construction and proper installation are essential.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Energy Savings:</strong> Well-insulated doors can save hundreds of dollars annually on energy costs.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Curb Appeal:</strong> An attractive door can increase your property value and make a great first impression.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Durability:</strong> Quality doors last longer, requiring less maintenance and fewer replacements over time.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Functionality:</strong> Smooth operation and proper fit ensure your doors work perfectly every time.</span>
              </li>
            </ul>
          </div>

          <div className="mt-16 text-center">
            <Card className="inline-block bg-accent/5 border-accent/20">
              <CardContent className="p-8">
                <h2 className="font-serif text-3xl font-bold mb-4">Ready to Choose Your Perfect Door?</h2>
                <p className="text-muted-foreground mb-6 max-w-2xl">
                  Get a free quote in minutes. Our experts will help you select the ideal door for your needs and budget.
                </p>
                <Link href="/quote">
                  <Button size="lg" className="bg-accent border-accent-border text-accent-foreground hover:text-accent-foreground" data-testid="button-get-quote">
                    Get Free Quote
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
