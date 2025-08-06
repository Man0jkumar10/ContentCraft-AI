import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { z } from "zod";
import { storage } from "./storage";
import { contentProcessor } from "./services/contentProcessor";
import { contentGenerationSchema } from "@shared/schema";

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Generate content from text input
  app.post("/api/content/generate", async (req, res) => {
    try {
      const validatedData = contentGenerationSchema.parse(req.body);
      
      const generatedContent = await contentProcessor.generatePlatformContent(validatedData);
      
      // Save to storage
      const contentRequest = await storage.createContentRequest({
        content: validatedData.content,
        tone: validatedData.tone,
        niche: validatedData.niche,
      }, generatedContent);

      res.json({ 
        success: true, 
        data: generatedContent,
        requestId: contentRequest.id
      });
    } catch (error) {
      console.error('Content generation error:', error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to generate content' 
      });
    }
  });

  // Process URL and generate content
  app.post("/api/content/generate-from-url", async (req, res) => {
    try {
      const { url, tone, niche } = req.body;
      
      if (!url || !tone || !niche) {
        return res.status(400).json({ 
          success: false, 
          error: 'URL, tone, and niche are required' 
        });
      }

      const extractedContent = await contentProcessor.processUrl(url);
      
      const generatedContent = await contentProcessor.generatePlatformContent({
        content: extractedContent,
        tone,
        niche
      });

      const contentRequest = await storage.createContentRequest({
        content: extractedContent,
        tone,
        niche,
      }, generatedContent);

      res.json({ 
        success: true, 
        data: generatedContent,
        requestId: contentRequest.id
      });
    } catch (error) {
      console.error('URL processing error:', error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to process URL' 
      });
    }
  });

  // Handle file upload and generate content
  app.post("/api/content/generate-from-file", upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ 
          success: false, 
          error: 'No file uploaded' 
        });
      }

      const { tone, niche } = req.body;
      
      if (!tone || !niche) {
        return res.status(400).json({ 
          success: false, 
          error: 'Tone and niche are required' 
        });
      }

      // For text files, extract content directly
      let content = '';
      const fileExtension = req.file.originalname.split('.').pop()?.toLowerCase();
      
      if (['txt', 'md'].includes(fileExtension || '')) {
        content = req.file.buffer.toString('utf-8');
      } else {
        // For other file types, you could implement specific processors
        // For now, return an error for unsupported formats
        return res.status(400).json({ 
          success: false, 
          error: 'Unsupported file format. Please upload TXT or MD files.' 
        });
      }

      const generatedContent = await contentProcessor.generatePlatformContent({
        content,
        tone,
        niche
      });

      const contentRequest = await storage.createContentRequest({
        content,
        tone,
        niche,
      }, generatedContent);

      res.json({ 
        success: true, 
        data: generatedContent,
        requestId: contentRequest.id
      });
    } catch (error) {
      console.error('File processing error:', error);
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to process file' 
      });
    }
  });

  // Get previous content request
  app.get("/api/content/:id", async (req, res) => {
    try {
      const contentRequest = await storage.getContentRequest(req.params.id);
      
      if (!contentRequest) {
        return res.status(404).json({ 
          success: false, 
          error: 'Content request not found' 
        });
      }

      res.json({ 
        success: true, 
        data: contentRequest 
      });
    } catch (error) {
      console.error('Fetch content error:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Failed to fetch content' 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
