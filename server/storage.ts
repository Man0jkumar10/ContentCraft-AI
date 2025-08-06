import { type ContentRequest, type InsertContentRequest, type GeneratedContent } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createContentRequest(request: InsertContentRequest, generatedContent: GeneratedContent): Promise<ContentRequest>;
  getContentRequest(id: string): Promise<ContentRequest | undefined>;
}

export class MemStorage implements IStorage {
  private contentRequests: Map<string, ContentRequest>;

  constructor() {
    this.contentRequests = new Map();
  }

  async createContentRequest(request: InsertContentRequest, generatedContent: GeneratedContent): Promise<ContentRequest> {
    const id = randomUUID();
    const contentRequest: ContentRequest = {
      id,
      content: request.content,
      tone: request.tone,
      niche: request.niche,
      generatedContent,
      createdAt: new Date(),
    };
    
    this.contentRequests.set(id, contentRequest);
    return contentRequest;
  }

  async getContentRequest(id: string): Promise<ContentRequest | undefined> {
    return this.contentRequests.get(id);
  }
}

export const storage = new MemStorage();
