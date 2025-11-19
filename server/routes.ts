import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { doorConfigSchema, insertLeadSchema, insertContactSchema } from "@shared/schema";
import { calculateQuote } from "@shared/pricing";
import { SITE_URL, SITE_ROUTES, getAbsoluteUrl } from "@shared/siteConfig";
import { doorTypes } from "@shared/doorTypes";
import { montgomeryCountyLocations, getLocationRoute } from "@shared/locations";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/calculate-quote", async (req, res) => {
    try {
      const doorConfig = doorConfigSchema.parse(req.body);
      
      const quote = calculateQuote(
        doorConfig.doorType,
        doorConfig.doorSize,
        doorConfig.energyEfficiency,
        doorConfig.windows,
        doorConfig.locks,
        doorConfig.zipCode
      );

      res.json(quote);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/leads", async (req, res) => {
    try {
      const leadData = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(leadData);
      res.status(201).json(lead);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/leads", async (req, res) => {
    try {
      const leads = await storage.getAllLeads();
      res.json(leads);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/leads/:id", async (req, res) => {
    try {
      const lead = await storage.getLeadById(req.params.id);
      if (!lead) {
        return res.status(404).json({ error: "Lead not found" });
      }
      res.json(lead);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);
      res.status(201).json(contact);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getAllContacts();
      res.json(contacts);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Sitemap.xml endpoint
  app.get("/sitemap.xml", (req, res) => {
    const currentDate = new Date().toISOString();
    
    // Static pages
    const staticPages = Object.values(SITE_ROUTES).map(route => ({
      loc: getAbsoluteUrl(route),
      lastmod: currentDate,
      changefreq: route === SITE_ROUTES.home ? 'daily' : 'weekly',
      priority: route === SITE_ROUTES.home ? '1.0' : '0.8',
    }));
    
    // Montgomery County overview page
    const montgomeryCountyPage = {
      loc: getAbsoluteUrl('/pennsylvania/montgomery-county'),
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: '0.9',
    };

    // Dynamic door pages
    const doorPages = Object.keys(doorTypes).map(doorId => ({
      loc: getAbsoluteUrl(`/doors/${doorId}`),
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: '0.7',
    }));

    // Location pages - Montgomery County, PA
    const locationPages = montgomeryCountyLocations.map(location => ({
      loc: getAbsoluteUrl(getLocationRoute(location)),
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: '0.85',
    }));

    const allPages = [...staticPages, montgomeryCountyPage, ...doorPages, ...locationPages];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map(page => `  <url>
    <loc>${page.loc}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(sitemap);
  });

  // Robots.txt endpoint
  app.get("/robots.txt", (req, res) => {
    const robotsTxt = `# Door Quoters - Robots.txt
User-agent: *
Allow: /
Disallow: /api/

# Sitemap
Sitemap: ${getAbsoluteUrl('/sitemap.xml')}

# Crawl-delay
Crawl-delay: 10`;

    res.header('Content-Type', 'text/plain');
    res.send(robotsTxt);
  });

  const httpServer = createServer(app);
  return httpServer;
}
