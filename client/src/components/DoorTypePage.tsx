import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ArrowRight, DollarSign } from "lucide-react";
import type { DoorTypeInfo } from "@shared/doorTypes";
import { SEOHead } from "@/components/SEOHead";
import { getAbsoluteUrl } from "@shared/siteConfig";

interface DoorTypePageProps {
  doorType: DoorTypeInfo;
}

export function DoorTypePage({ doorType }: DoorTypePageProps) {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={doorType.name}
        description={`${doorType.description} ${doorType.priceRange ? `Price range: ${doorType.priceRange}` : ''}`}
        canonical={`/doors/${doorType.id}`}
        keywords={[doorType.name.toLowerCase(), `${doorType.category} doors`, "door installation", "door replacement"]}
      />
      
      <section className="bg-card py-12 md:py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="heading-door-type">
              {doorType.name}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {doorType.description}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <Card className="lg:col-span-2">
              <CardContent className="p-8">
                <h2 className="font-serif text-3xl font-bold mb-6" data-testid="heading-key-features">Key Features</h2>
                <div className="grid gap-4" data-testid="list-features">
                  {doorType.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3" data-testid={`feature-${index}`}>
                      <div className="bg-accent/10 rounded-full p-1 mt-1">
                        <Check className="h-5 w-5 text-accent" />
                      </div>
                      <p className="text-lg leading-relaxed">{feature}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {doorType.priceRange && (
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-accent/10 rounded-lg p-2">
                        <DollarSign className="h-6 w-6 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold">Price Range</h3>
                    </div>
                    <p className="text-2xl font-bold text-accent">{doorType.priceRange}</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Pricing varies by size, features, and installation requirements
                    </p>
                  </CardContent>
                </Card>
              )}

              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-4">Get Your Free Quote</h3>
                  <p className="text-muted-foreground mb-4">
                    Ready to install {doorType.name.toLowerCase()}? Get a personalized quote in minutes.
                  </p>
                  <Link href="/quote">
                    <Button
                      className="w-full"
                      data-testid="button-get-quote"
                    >
                      Calculate Quote <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>

          <Card>
            <CardContent className="p-8">
              <h2 className="font-serif text-3xl font-bold mb-6">Common Applications</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {doorType.applications.map((application, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                    <ArrowRight className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-lg">{application}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-12 text-center">
            <Card className="inline-block">
              <CardContent className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-3">Need Expert Advice?</h3>
                <p className="text-muted-foreground mb-6 max-w-2xl">
                  Our door specialists can help you choose the perfect {doorType.name.toLowerCase()} for your project.
                  Contact us today for personalized recommendations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact">
                    <Button size="lg" variant="outline" data-testid="button-contact">
                      Contact Us
                    </Button>
                  </Link>
                  <Link href="/quote">
                    <Button
                      size="lg"
                      data-testid="button-quote-bottom"
                    >
                      Get Free Quote
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
