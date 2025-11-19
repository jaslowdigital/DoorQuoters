import { SEOHead } from "@/components/SEOHead";
import { SITE_ROUTES } from "@shared/siteConfig";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Privacy Policy"
        description="Door Quoters privacy policy. Learn how we collect, use, and protect your personal information when you use our door installation services."
        canonical={SITE_ROUTES.privacyPolicy}
        noindex={true}
      />
      
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6" data-testid="heading-privacy">
            Privacy Policy
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl leading-relaxed">
            Last updated: October 21, 2025
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-serif text-3xl font-bold mb-4">Introduction</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              DoorQuoters.com ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Information We Collect</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="space-y-2 mb-8">
              <li className="text-muted-foreground">Contact information (name, email address, phone number)</li>
              <li className="text-muted-foreground">Address and ZIP code for location-based pricing</li>
              <li className="text-muted-foreground">Door preferences and project details</li>
              <li className="text-muted-foreground">Messages and correspondence sent through our contact forms</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">How We Use Your Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="space-y-2 mb-8">
              <li className="text-muted-foreground">Provide personalized door installation quotes</li>
              <li className="text-muted-foreground">Respond to your inquiries and customer service requests</li>
              <li className="text-muted-foreground">Send you updates about your quote or project</li>
              <li className="text-muted-foreground">Improve our website and services</li>
              <li className="text-muted-foreground">Comply with legal obligations</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Information Sharing</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Data Security</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="space-y-2 mb-8">
              <li className="text-muted-foreground">Access the personal information we hold about you</li>
              <li className="text-muted-foreground">Request correction of inaccurate information</li>
              <li className="text-muted-foreground">Request deletion of your personal information</li>
              <li className="text-muted-foreground">Opt-out of marketing communications</li>
            </ul>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Cookies</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our website may use cookies to enhance your browsing experience. You can control cookie preferences through your browser settings.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>

            <h2 className="font-serif text-3xl font-bold mb-4 mt-12">Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have questions about this Privacy Policy, please contact us:
            </p>
            <ul className="space-y-2 mb-8">
              <li className="text-muted-foreground">Email: privacy@doorquoters.com</li>
              <li className="text-muted-foreground">Phone: (215) 986-2170</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
