import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { SITE_ROUTES } from "@shared/siteConfig";

export default function Services() {
  const doorTypes = [
    {
      title: "Entry Doors",
      description: "Enhance your home's curb appeal and security with our premium entry doors.",
      materials: ["Steel", "Fiberglass", "Wood"],
      features: [
        "Energy-efficient options",
        "Custom designs available",
        "Multiple finish options",
        "Advanced security features",
      ],
    },
    {
      title: "Patio & Sliding Doors",
      description: "Connect your indoor and outdoor spaces with beautiful patio doors.",
      materials: ["Vinyl", "Aluminum", "Wood"],
      features: [
        "Large glass panels for natural light",
        "Smooth sliding mechanisms",
        "Weather-resistant seals",
        "Low-maintenance materials",
      ],
    },
    {
      title: "French Doors",
      description: "Add elegance and sophistication with classic french door designs.",
      materials: ["Wood", "Fiberglass", "Steel"],
      features: [
        "Single or double configurations",
        "Interior or exterior options",
        "Customizable glass patterns",
        "Traditional and modern styles",
      ],
    },
    {
      title: "Storm Doors",
      description: "Protect your entry door while adding ventilation and light.",
      materials: ["Aluminum", "Vinyl"],
      features: [
        "Self-storing screens",
        "Energy efficiency boost",
        "Decorative glass options",
        "Heavy-duty construction",
      ],
    },
  ];

  const process = [
    {
      step: "1",
      title: "Free Consultation",
      description: "We discuss your needs, take measurements, and provide expert recommendations.",
    },
    {
      step: "2",
      title: "Precise Measurement",
      description: "Our team takes accurate measurements to ensure a perfect fit for your new door.",
    },
    {
      step: "3",
      title: "Professional Installation",
      description: "Expert installers complete the work efficiently with attention to every detail.",
    },
    {
      step: "4",
      title: "Final Inspection",
      description: "We ensure everything is perfect and clean up completely before we leave.",
    },
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Door Installation Services"
        description="Professional door installation and replacement services. Entry doors, patio doors, french doors, and storm doors. Expert installation with warranty protection."
        canonical={SITE_ROUTES.services}
        keywords={["door installation", "door services", "entry door installation", "patio door installation", "french doors", "storm doors"]}
      />
      
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Professional door installation and replacement for every room in your home
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="space-y-12 md:space-y-16">
            {doorTypes.map((door, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <Card className="h-full">
                    <CardContent className="p-8">
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-0">
                        <p className="text-muted-foreground font-medium">
                          {door.title} Image
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                    {door.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    {door.description}
                  </p>

                  <div className="mb-6">
                    <h3 className="font-semibold text-lg mb-3">Available Materials:</h3>
                    <div className="flex flex-wrap gap-2">
                      {door.materials.map((material, i) => (
                        <span
                          key={i}
                          className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg font-medium"
                        >
                          {material}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg">Key Features:</h3>
                    {door.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Our Installation Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From consultation to completion, we ensure a smooth experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {process.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow" data-testid={`card-process-${index}`}>
                <CardContent className="p-6 md:p-8">
                  <div className="bg-accent text-accent-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 font-serif text-2xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-accent text-accent-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Home?
          </h2>
          <p className="text-xl mb-8 text-accent-foreground/90 leading-relaxed">
            Get a personalized quote for your door installation project today
          </p>
          <Link href="/quote">
            <Button
              size="lg"
              className="bg-primary border-primary-border text-primary-foreground hover:text-primary-foreground text-lg px-10 py-6"
              data-testid="button-services-get-quote"
            >
              Get Free Quote
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
