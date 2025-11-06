import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { doorCategories } from "@shared/doorTypes";
import { SEOHead } from "@/components/SEOHead";
import { SITE_ROUTES } from "@shared/siteConfig";

export default function DoorsByMaterial() {
  const category = doorCategories.material;

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Doors by Material"
        description="Choose the perfect door material for your needs - from classic wood to modern fiberglass. Explore metal, steel, glass, plastic, and more door materials."
        canonical={SITE_ROUTES.doorsByMaterial}
        keywords={["wood doors", "steel doors", "fiberglass doors", "glass doors", "metal doors", "door materials"]}
      />
      
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6" data-testid="heading-category">
            {category.title}
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            {category.description}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.doors.map((door) => (
              <Card key={door.id} className="hover:-translate-y-1 transition-all duration-300" data-testid={`card-door-${door.id}`}>
                <CardContent className="p-6">
                  <h3 className="font-serif text-2xl font-bold mb-3">{door.name}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">{door.description}</p>
                  {door.priceRange && (
                    <p className="text-accent font-semibold mb-4">{door.priceRange}</p>
                  )}
                  <Link href={`/doors/${door.id}`}>
                    <Button variant="outline" className="w-full" data-testid={`button-learn-${door.id}`}>
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <h2 className="font-serif text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Get a free, personalized quote for your door installation project
            </p>
            <Link href="/quote">
              <Button size="lg" className="bg-accent border-accent-border text-accent-foreground hover:text-accent-foreground" data-testid="button-get-quote">
                Get Free Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
