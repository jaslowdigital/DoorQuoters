import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Shield, TrendingUp } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { SITE_ROUTES } from "@shared/siteConfig";

export default function About() {
  const values = [
    {
      icon: Award,
      title: "Quality Craftsmanship",
      description: "We take pride in every installation, ensuring the highest standards of workmanship.",
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Your satisfaction is our top priority. We listen, advise, and deliver exceptional service.",
    },
    {
      icon: Shield,
      title: "Warranty Protection",
      description: "All our installations come with comprehensive warranties for your peace of mind.",
    },
    {
      icon: TrendingUp,
      title: "Continuous Improvement",
      description: "We stay current with industry trends and technologies to serve you better.",
    },
  ];

  const team = [
    {
      name: "John Anderson",
      role: "Founder & CEO",
      description: "20+ years of experience in door installation and home improvement.",
    },
    {
      name: "Maria Garcia",
      role: "Lead Installation Specialist",
      description: "Expert craftsperson with a keen eye for detail and customer satisfaction.",
    },
    {
      name: "David Chen",
      role: "Customer Relations Manager",
      description: "Dedicated to ensuring every customer has an exceptional experience.",
    },
  ];

  const certifications = [
    "Licensed & Insured",
    "Energy Star Partner",
    "Better Business Bureau A+ Rating",
    "Certified Door Installation Professionals",
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title="About Us"
        description="Your trusted partner for professional door installation since 2004. Licensed, insured, and Energy Star certified. A+ BBB rating."
        canonical={SITE_ROUTES.about}
        keywords={["door company", "door installation company", "licensed door installer", "professional door services"]}
      />
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">About Door Quoters</h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner for professional door installation since 2004
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-serif text-4xl font-bold mb-6">Our Story</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Founded in 2004, Door Quoters has been transforming homes across the nation with
              beautiful, high-quality door installations. What started as a small family business
              has grown into a trusted name in residential and commercial door services.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Our mission is simple: provide homeowners with exceptional door installation services
              at fair prices, backed by expert craftsmanship and outstanding customer service. We
              believe that a beautiful, well-installed door can transform not just an entryway, but
              the entire character of a home.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, with over 5,000 successful installations and a team of certified professionals,
              we continue to set the standard for quality and reliability in the door installation
              industry.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow" data-testid={`card-value-${index}`}>
                <CardContent className="p-6 md:p-8">
                  <div className="bg-accent/10 rounded-lg p-4 w-fit mb-4">
                    <value.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experienced professionals dedicated to your satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {team.map((member, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow" data-testid={`card-team-${index}`}>
                <CardContent className="p-6 md:p-8">
                  <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center">
                    <p className="text-muted-foreground font-medium">{member.name}</p>
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-accent font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground leading-relaxed">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Certifications & Partnerships
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted, certified, and committed to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow" data-testid={`card-cert-${index}`}>
                <CardContent className="p-6 md:p-8">
                  <div className="bg-accent/10 rounded-full p-4 w-fit mx-auto mb-4">
                    <Award className="h-8 w-8 text-accent" />
                  </div>
                  <p className="font-semibold">{cert}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Service Area</h2>
              <p className="text-xl text-primary-foreground/90 mb-6 leading-relaxed">
                We proudly serve residential and commercial customers across the United States.
                Contact us to confirm service availability in your area.
              </p>
              <div className="aspect-video bg-primary-foreground/10 rounded-lg flex items-center justify-center">
                <p className="text-primary-foreground/80 font-medium">Service Area Map</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
