import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, TrendingDown, Award, Clock, Star, CheckCircle } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { SITE_ROUTES } from "@shared/siteConfig";

export default function Home() {
  const features = [
    {
      icon: CheckCircle,
      title: "Free Quote",
      description: "100% Free",
    },
    {
      icon: TrendingDown,
      title: "Huge Savings",
      description: "At Lowest Price",
    },
    {
      icon: Award,
      title: "Energy Star",
      description: "100% Guarantee",
    },
    {
      icon: Clock,
      title: "Time Saving",
      description: "Fast Door Pricing",
    },
  ];

  const stats = [
    {
      number: "867",
      label: "Free Quotes Given",
    },
    {
      number: "99.97%",
      label: "Happy Customers",
    },
    {
      number: "84%",
      label: "Cheaper Quotes",
    },
    {
      number: "100%",
      label: "FREE Door Quotes",
    },
  ];

  const testimonials = [
    {
      name: "Mila Kunis",
      rating: 5,
      text: "Very quick and easy process. Door Quoters made it easy for me to know the starting price points for replacing my front door.",
    },
    {
      name: "Mike Sendler",
      rating: 5,
      text: "Super friendly people. Answered all my questions I had about how much it was going to cost to get new sliding door installed.",
    },
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Free Door Quotes"
        description="Get 100% free door installation quotes online. Professional door replacement services with huge savings. Compare prices on entry doors, patio doors, french doors, and more."
        canonical={SITE_ROUTES.home}
        keywords={["door quotes", "door installation", "door replacement", "free quotes", "entry doors", "patio doors", "french doors"]}
      />
      <section className="bg-card py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Free Door Quotes
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            100% Free Door Estimates
          </p>
          <Link href="/quote">
            <Button
              size="lg"
              className="text-lg px-10 py-6"
              data-testid="button-hero-get-quote"
            >
              Get Free Quote
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center" data-testid={`card-feature-${index}`}>
                <CardContent className="p-6">
                  <div className="bg-primary/10 rounded-full p-4 w-fit mx-auto mb-3">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-card">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              Free Door Quotes - Get The Best Estimates On New Doors
            </h2>
            <p className="text-lg leading-relaxed max-w-4xl mx-auto">
              Are you looking for new doors for your home or business? Don't settle for inferior quality or overpriced products. 
              At <strong>DoorQuoters.com</strong>, we offer free door quotes from our team of experts. We'll help you choose the 
              perfect doors for your needs, budget, and style preferences. Whether you need new interior doors, exterior doors, 
              or specialized doors for your property, we've got you covered.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-4">
              How Our Free Door Quotes Work
            </h3>
            <p className="text-base leading-relaxed mb-6">
              Our free door quotes service is easy and convenient. Simply fill out the form and tell our door specialists what type 
              of door you are looking for. We'll assess your needs, and provide you with a range of options that meet your requirements. 
              We'll also provide you with a detailed quote, including all costs and fees, so you know exactly what to expect. With our 
              transparent pricing and expert advice, you can make an informed decision about your new doors.
            </p>

            <div className="text-center py-8">
              <Link href="/quote">
                <Button size="lg" data-testid="button-get-free-quote">
                  Get Your Free Quote Now
                </Button>
              </Link>
              <p className="text-sm text-muted-foreground mt-3">
                It's For Free! Zero Quote Obligation
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="font-serif text-5xl md:text-6xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-base md:text-lg font-medium text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Customer Reviews
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} data-testid={`card-testimonial-${index}`}>
                <CardContent className="p-6 md:p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                    <span className="ml-2 text-sm font-medium">5/5</span>
                  </div>
                  <p className="text-base leading-relaxed mb-4">
                    {testimonial.text}
                  </p>
                  <p className="font-semibold">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Contact Us for Your Free Door Quotes Today!
          </h2>
          <p className="text-lg mb-8 leading-relaxed">
            Ready to get started? Complete the free door quote form to access your door quote. Our team of experts 
            will work with you to find the perfect doors for your needs and budget.
          </p>
          <Link href="/quote">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-10 py-6"
              data-testid="button-cta-get-quote"
            >
              Start Your Free Quote
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
