import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DoorOpen, Home as HomeIcon, Building, Wrench, Shield, Award, Clock, Star } from "lucide-react";
import heroImage from "@assets/stock_images/modern_front_door_ho_e326cb2c.jpg";

export default function Home() {
  const services = [
    {
      icon: DoorOpen,
      title: "Residential Doors",
      description: "Beautiful entry doors, patio doors, and french doors for your home with expert installation.",
    },
    {
      icon: Building,
      title: "Commercial Doors",
      description: "Durable, secure commercial door solutions for businesses of all sizes.",
    },
    {
      icon: Wrench,
      title: "Custom Solutions",
      description: "Custom-designed doors tailored to your specific needs and architectural style.",
    },
  ];

  const whyChooseUs = [
    {
      icon: Award,
      stat: "20+",
      label: "Years Experience",
    },
    {
      icon: HomeIcon,
      stat: "5,000+",
      label: "Doors Installed",
    },
    {
      icon: Shield,
      stat: "100%",
      label: "Satisfaction Rate",
    },
    {
      icon: Clock,
      stat: "24/7",
      label: "Support Available",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Chicago, IL",
      rating: 5,
      text: "Door Quoters transformed our entryway! The installation was quick, professional, and the new door looks absolutely stunning. Highly recommend!",
    },
    {
      name: "Michael Chen",
      location: "Los Angeles, CA",
      rating: 5,
      text: "Excellent service from start to finish. The team helped us choose the perfect patio door and the installation was flawless. Very happy with our choice!",
    },
    {
      name: "Emily Rodriguez",
      location: "Houston, TX",
      rating: 5,
      text: "Professional, courteous, and efficient. They replaced three doors in our home and the quality is outstanding. Worth every penny!",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center text-primary-foreground">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 text-center">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Transform Your Home<br />
            with Beautiful Doors
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Professional door installation and replacement services. Get your free quote in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/quote">
              <Button
                size="lg"
                className="bg-accent border-accent-border text-accent-foreground hover:text-accent-foreground text-lg px-8 py-6"
                data-testid="button-hero-get-quote"
              >
                Get Free Quote
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="bg-primary-foreground/10 backdrop-blur-md border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 text-lg px-8 py-6"
                data-testid="button-hero-browse-services"
              >
                Browse Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expert door installation and replacement for residential and commercial properties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:-translate-y-1 transition-all duration-300 hover:shadow-xl" data-testid={`card-service-${index}`}>
                <CardContent className="p-6 md:p-8">
                  <div className="bg-accent/10 rounded-lg p-4 w-fit mb-4">
                    <service.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Quality craftsmanship and customer satisfaction guaranteed
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow" data-testid={`card-stat-${index}`}>
                <CardContent className="p-6 md:p-8">
                  <div className="bg-primary/10 rounded-full p-4 w-fit mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">
                    {item.stat}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground font-medium">
                    {item.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow" data-testid={`card-testimonial-${index}`}>
                <CardContent className="p-6 md:p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <div className="border-t pt-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-accent text-accent-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-accent-foreground/90 leading-relaxed">
            Get your free, no-obligation quote in minutes. Our team is ready to help you find the perfect door for your home.
          </p>
          <Link href="/quote">
            <Button
              size="lg"
              className="bg-primary border-primary-border text-primary-foreground hover:text-primary-foreground text-lg px-10 py-6"
              data-testid="button-cta-get-quote"
            >
              Get Your Free Quote Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
