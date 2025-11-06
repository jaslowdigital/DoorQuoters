import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { doorCategories } from "@shared/doorTypes";
import { SEOHead } from "@/components/SEOHead";
import { SITE_ROUTES } from "@shared/siteConfig";

export default function SiteMap() {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Site Map"
        description="Complete site map for Door Quoters. Find all our door products, services, and information pages quickly and easily."
        canonical={SITE_ROUTES.sitemap}
        keywords={["site map", "door quoters navigation", "all pages"]}
      />
      
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6" data-testid="heading-sitemap">
            Site Map
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl leading-relaxed">
            Find everything on DoorQuoters.com quickly and easily
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Main Pages</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li>
                    <Link href="/" className="text-accent hover:underline">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="text-accent hover:underline">
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="text-accent hover:underline">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/quote" className="text-accent hover:underline">
                      Get a Quote
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="text-accent hover:underline">
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="text-accent hover:underline">
                      FAQ
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Door Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li>
                    <Link href="/doors-by-material" className="text-accent hover:underline">
                      Doors by Material
                    </Link>
                  </li>
                  <li>
                    <Link href="/doors-by-design" className="text-accent hover:underline">
                      Doors by Design & Location
                    </Link>
                  </li>
                  <li>
                    <Link href="/door-types" className="text-accent hover:underline">
                      Door Types & Mechanisms
                    </Link>
                  </li>
                  <li>
                    <Link href="/about-doors" className="text-accent hover:underline">
                      About Doors
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Legal & Info</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li>
                    <Link href="/privacy-policy" className="text-accent hover:underline">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms-of-service" className="text-accent hover:underline">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link href="/sitemap" className="text-accent hover:underline">
                      Site Map
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Doors by Material ({doorCategories.material.doors.length} types)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {doorCategories.material.doors.map((door) => (
                    <Link key={door.id} href={`/doors/${door.id}`} className="text-accent hover:underline">
                      {door.name}
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Doors by Design & Location ({doorCategories.design.doors.length} types)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {doorCategories.design.doors.map((door) => (
                    <Link key={door.id} href={`/doors/${door.id}`} className="text-accent hover:underline">
                      {door.name}
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Door Types & Mechanisms ({doorCategories.type.doors.length} types)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {doorCategories.type.doors.map((door) => (
                    <Link key={door.id} href={`/doors/${door.id}`} className="text-accent hover:underline">
                      {door.name}
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
