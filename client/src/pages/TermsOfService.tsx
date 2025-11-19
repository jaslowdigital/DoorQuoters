import { SEOHead } from "@/components/SEOHead";
import { SITE_ROUTES } from "@shared/siteConfig";

export default function TermsOfService() {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Terms of Service"
        description="Door Quoters terms of service. Review our service terms, warranties, and user responsibilities for door installation services."
        canonical={SITE_ROUTES.termsOfService}
        noindex={true}
      />
      
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6" data-testid="heading-terms">
            Terms of Service
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl leading-relaxed">
            Last updated: October 21, 2025
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-serif text-3xl font-bold mb-4">Agreement to Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              By accessing and using DoorQuoters.com, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this website.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Use License</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Permission is granted to temporarily use DoorQuoters.com for personal, non-commercial purposes. This license does not include:
            </p>
            <ul className="space-y-2 mb-8">
              <li className="text-muted-foreground">Modifying or copying website materials</li>
              <li className="text-muted-foreground">Using materials for commercial purposes</li>
              <li className="text-muted-foreground">Attempting to reverse engineer any software</li>
              <li className="text-muted-foreground">Removing copyright or proprietary notations</li>
              <li className="text-muted-foreground">Transferring materials to another person or server</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Quote Disclaimer</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Quotes provided through our online calculator are estimates only and may vary based on actual site conditions, specific product availability, and other factors. Final pricing will be provided after a professional inspection of your property. We reserve the right to modify quotes based on site-specific requirements.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Service Area</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our services are available in specific geographic areas. Service availability will be confirmed when you request a quote. We reserve the right to decline service requests outside our operating areas.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Accuracy of Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              While we strive to provide accurate product information and pricing, errors may occur. We reserve the right to correct any errors, inaccuracies, or omissions and to change or update information at any time without prior notice.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">User Responsibilities</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              When using our services, you agree to:
            </p>
            <ul className="space-y-2 mb-8">
              <li className="text-muted-foreground">Provide accurate and truthful information</li>
              <li className="text-muted-foreground">Maintain the security of your account credentials</li>
              <li className="text-muted-foreground">Comply with all applicable laws and regulations</li>
              <li className="text-muted-foreground">Not use our services for any unlawful purpose</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              DoorQuoters.com and its suppliers will not be liable for any damages arising out of the use or inability to use our website or services, even if we have been notified of the possibility of such damages. Some jurisdictions do not allow limitations on implied warranties or liability for consequential damages, so these limitations may not apply to you.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which DoorQuoters.com operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after changes constitutes acceptance of the modified terms.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For questions about these Terms of Service, please contact us:
            </p>
            <ul className="space-y-2 mb-8">
              <li className="text-muted-foreground">Email: legal@doorquoters.com</li>
              <li className="text-muted-foreground">Phone: (215) 986-2170</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
