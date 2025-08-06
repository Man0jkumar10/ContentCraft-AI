import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const contentRequests = pgTable("content_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  content: text("content").notNull(),
  tone: text("tone").notNull(),
  niche: text("niche").notNull(),
  generatedContent: jsonb("generated_content"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContentRequestSchema = createInsertSchema(contentRequests).pick({
  content: true,
  tone: true,
  niche: true,
});

export const contentGenerationSchema = z.object({
  content: z.string().min(10, "Content must be at least 10 characters long"),
  tone: z.enum(["Professional", "Casual & Fun", "Gen Z", "Formal", "Motivational", "Educational"]),
  niche: z.enum(["Technology", "Business & Finance", "Health & Fitness", "Fashion & Beauty", "Food & Cooking", "Travel", "Education", "Entertainment"]),
});

export type InsertContentRequest = z.infer<typeof insertContentRequestSchema>;
export type ContentRequest = typeof contentRequests.$inferSelect;
export type ContentGenerationRequest = z.infer<typeof contentGenerationSchema>;

export interface GeneratedContent {
  instagram: {
    caption: string;
    hashtags: string[];
    characterCount: number;
  };
  linkedin: {
    post: string;
    hashtags: string[];
    characterCount: number;
  };
  twitter: {
    post: string;
    characterCount: number;
  };
  youtube: {
    title: string;
    description: string;
  };
  email: {
    content: string;
    wordCount: number;
  };
  infographic: {
    title: string;
    points: string[];
  };
  blog: {
    summary: string;
    wordCount: number;
  };
  tiktok: {
    hook: string;
    problem: string;
    solution: string;
    cta: string;
    duration: string;
  };
}
