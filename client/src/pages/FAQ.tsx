import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";
import { SITE_ROUTES } from "@shared/siteConfig";

export default function FAQ() {
  const faqs = [
    {
      category: "General Questions",
      questions: [
        {
          q: "How long does a door installation typically take?",
          a: "Most door installations can be completed in 4-6 hours. This includes removal of the old door, preparation of the opening, installation of the new door, and final adjustments. More complex installations or custom work may take longer.",
        },
        {
          q: "Do you offer free estimates?",
          a: "Yes! We provide free, no-obligation quotes. You can get an instant estimate using our online quote calculator, or schedule a free in-home consultation for more detailed measurements and recommendations.",
        },
        {
          q: "What brands of doors do you install?",
          a: "We work with all major door manufacturers and can source doors from premium brands as well as budget-friendly options. We'll help you choose the best door for your needs and budget during your consultation.",
        },
        {
          q: "Are your installers licensed and insured?",
          a: "Absolutely. All our installation professionals are licensed, insured, and have extensive experience in door installation. We carry comprehensive liability insurance for your protection.",
        },
      ],
    },
    {
      category: "Pricing & Payment",
      questions: [
        {
          q: "What factors affect the cost of door installation?",
          a: "Several factors influence pricing: door type and material, size (standard vs. custom), energy efficiency rating, glass and window options, lock systems, and your location. Our quote calculator provides an accurate estimate based on these factors.",
        },
        {
          q: "Do you offer financing options?",
          a: "Yes, we offer flexible financing plans to make your door installation more affordable. Contact us to discuss available financing options and find a payment plan that works for you.",
        },
        {
          q: "What payment methods do you accept?",
          a: "We accept cash, checks, and all major credit cards. Payment is typically due upon completion of the installation, with partial payment required for custom orders.",
        },
        {
          q: "Are there any hidden fees?",
          a: "No hidden fees. Our quotes include all costs: the door, hardware, installation labor, and cleanup. Any additional work needed (like frame repair) will be discussed and approved by you before we proceed.",
        },
      ],
    },
    {
      category: "Installation Process",
      questions: [
        {
          q: "Do I need to be home during installation?",
          a: "Yes, we require someone 18 or older to be present during the entire installation process to answer questions and approve the completed work.",
        },
        {
          q: "Will you remove and dispose of my old door?",
          a: "Yes, we'll carefully remove your old door and haul it away at no additional charge. We also clean up all debris and leave your home neat and tidy.",
        },
        {
          q: "Can you install a door in an existing frame?",
          a: "In many cases, yes. However, we'll need to inspect the existing frame to ensure it's in good condition and properly square. If frame repair or replacement is needed, we'll discuss options with you.",
        },
        {
          q: "What if the door doesn't fit properly after installation?",
          a: "Our professional installers ensure proper fit and function before completing the job. All installations come with our satisfaction guarantee, and we'll make any necessary adjustments at no extra cost.",
        },
      ],
    },
    {
      category: "Product & Warranty",
      questions: [
        {
          q: "What kind of warranty do you offer?",
          a: "We offer a comprehensive warranty covering both the door (manufacturer's warranty) and our installation workmanship (typically 1-2 years). Specific warranty terms depend on the door and manufacturer chosen.",
        },
        {
          q: "What's the difference between steel, fiberglass, and wood doors?",
          a: "Steel doors are durable and affordable with excellent security. Fiberglass doors resist denting and weathering with low maintenance. Wood doors offer classic beauty and can be refinished, but require more maintenance. We'll help you choose the best option for your needs.",
        },
        {
          q: "How energy-efficient are new doors?",
          a: "Modern doors are significantly more energy-efficient than older models. Energy Star rated doors can reduce heating and cooling costs by 10-15%. We offer various energy efficiency ratings to match your climate and budget.",
        },
        {
          q: "Can I customize my door?",
          a: "Absolutely! We offer extensive customization options including glass styles, hardware finishes, colors, and even fully custom designs. Our team will help you create the perfect door for your home's style.",
        },
      ],
    },
    {
      category: "Timeline & Scheduling",
      questions: [
        {
          q: "How soon can you install my door?",
          a: "For standard doors, we typically schedule installations within 1-2 weeks. Custom doors may take 4-6 weeks for manufacturing before installation. We'll provide an accurate timeline when you place your order.",
        },
        {
          q: "What happens if bad weather delays my installation?",
          a: "Safety first! If severe weather makes installation unsafe or impractical, we'll reschedule at no charge. We'll work with you to find the next available date that works for both parties.",
        },
        {
          q: "Can you work on weekends?",
          a: "Yes, we offer Saturday appointments for your convenience. Contact us to check weekend availability in your area.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Frequently Asked Questions"
        description="Find answers to common questions about door installation services, pricing, warranties, and the installation process. Licensed, insured door installation professionals."
        canonical={SITE_ROUTES.faq}
        keywords={["door installation faq", "door installation questions", "door replacement faq", "door installation cost", "door warranty"]}
      />
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Find answers to common questions about our door installation services
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="space-y-12">
            {faqs.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-primary">
                  {category.category}
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.questions.map((faq, faqIndex) => (
                    <AccordionItem
                      key={faqIndex}
                      value={`${categoryIndex}-${faqIndex}`}
                      className="border rounded-lg px-6 bg-card hover:shadow-md transition-shadow"
                      data-testid={`accordion-faq-${categoryIndex}-${faqIndex}`}
                    >
                      <AccordionTrigger className="text-left hover:no-underline py-6">
                        <span className="font-semibold text-lg pr-4">{faq.q}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Still Have Questions?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Our team is here to help! Contact us directly or get a free quote to discuss your
            specific door installation needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8"
                data-testid="button-faq-contact"
              >
                Contact Us
              </Button>
            </Link>
            <Link href="/quote">
              <Button
                size="lg"
                className="bg-accent border-accent-border text-accent-foreground hover:text-accent-foreground text-lg px-8"
                data-testid="button-faq-get-quote"
              >
                Get Free Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
