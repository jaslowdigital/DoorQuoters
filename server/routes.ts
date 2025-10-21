import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { doorConfigSchema, insertLeadSchema, insertContactSchema } from "@shared/schema";
import { calculateQuote } from "@shared/pricing";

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

  const httpServer = createServer(app);
  return httpServer;
}
