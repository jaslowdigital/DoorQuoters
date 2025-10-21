import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const leads = pgTable("leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  zipCode: text("zip_code").notNull(),
  doorType: text("door_type").notNull(),
  doorSize: text("door_size").notNull(),
  energyEfficiency: text("energy_efficiency").notNull(),
  windows: text("windows").notNull(),
  locks: text("locks").notNull(),
  quoteMin: integer("quote_min").notNull(),
  quoteMax: integer("quote_max").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  createdAt: true,
});

export const insertContactSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
});

export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contactSubmissions.$inferSelect;

export const doorConfigSchema = z.object({
  doorType: z.string().min(1, "Please select a door type"),
  doorSize: z.string().min(1, "Please select a door size"),
  customWidth: z.string().optional(),
  customHeight: z.string().optional(),
  energyEfficiency: z.string().min(1, "Please select energy efficiency"),
  windows: z.string().min(1, "Please select window option"),
  locks: z.string().min(1, "Please select lock configuration"),
  zipCode: z.string().regex(/^\d{5}$/, "ZIP code must be 5 digits"),
});

export const leadCaptureSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().regex(/^\(\d{3}\) \d{3}-\d{4}$/, "Phone format: (XXX) XXX-XXXX"),
  email: z.string().email("Invalid email address"),
  zipCode: z.string().regex(/^\d{5}$/, "ZIP code must be 5 digits"),
});

export type DoorConfig = z.infer<typeof doorConfigSchema>;
export type LeadCapture = z.infer<typeof leadCaptureSchema>;
