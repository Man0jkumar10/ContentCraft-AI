import { gemini } from './gemini';
import { ContentGenerationRequest, GeneratedContent } from '@shared/schema';

export class ContentProcessor {
  async generatePlatformContent(request: ContentGenerationRequest): Promise<GeneratedContent> {
    const prompt = this.buildPrompt(request);

    try {
      const response = await gemini.models.generateContent({
        model: "gemini-2.5-pro",
        config: {
          systemInstruction: "You are an expert AI assistant that repurposes content into platform-specific, engaging formats. Always respond with valid JSON in the exact structure requested.",
          responseMimeType: "application/json",
          temperature: 0.7,
        },
        contents: prompt,
      });

      const generatedContent = JSON.parse(response.text || '{}');
      return this.validateAndFormatContent(generatedContent);
    } catch (error) {
      console.error('Error generating content:', error);
      throw new Error('Failed to generate content. Please try again.');
    }
  }

  private buildPrompt(request: ContentGenerationRequest): string {
    return `
You are an expert AI assistant that repurposes any type of content into platform-specific, engaging formats.

Input content: "${request.content}"

User preferences:
- Tone: ${request.tone}
- Niche: ${request.niche}

Generate creative and unique content for each platform. Respond with JSON in this exact structure:

{
  "instagram": {
    "caption": "Short engaging caption with emojis",
    "hashtags": ["hashtag1", "hashtag2", "hashtag3", "hashtag4", "hashtag5"],
    "characterCount": 0
  },
  "linkedin": {
    "post": "Professional, longer, value-driven post",
    "hashtags": ["hashtag1", "hashtag2", "hashtag3"],
    "characterCount": 0
  },
  "twitter": {
    "post": "Short, punchy post under 280 characters",
    "characterCount": 0
  },
  "youtube": {
    "title": "Catchy, SEO-optimized video title",
    "description": "2-3 line engaging description"
  },
  "email": {
    "content": "Friendly and informative newsletter paragraph",
    "wordCount": 0
  },
  "infographic": {
    "title": "Visual content title",
    "points": ["Point 1", "Point 2", "Point 3", "Point 4", "Point 5"]
  },
  "blog": {
    "summary": "Short version of the content in under 150 words",
    "wordCount": 0
  },
  "tiktok": {
    "hook": "Opening hook (0-3 seconds)",
    "problem": "Problem identification (3-8 seconds)", 
    "solution": "Solution presentation (8-20 seconds)",
    "cta": "Call to action (20-30 seconds)",
    "duration": "30 seconds"
  }
}

Requirements:
- Tailor the language and format for each platform
- Keep it engaging and relevant to the ${request.niche} niche
- Use ${request.tone} tone throughout
- Avoid repeating the same phrases across outputs
- Include appropriate emojis for social platforms
- Ensure character limits are respected
- Make content actionable and valuable
`;
  }

  private validateAndFormatContent(content: any): GeneratedContent {
    // Calculate character counts
    if (content.instagram?.caption) {
      content.instagram.characterCount = content.instagram.caption.length;
    }
    if (content.linkedin?.post) {
      content.linkedin.characterCount = content.linkedin.post.length;
    }
    if (content.twitter?.post) {
      content.twitter.characterCount = content.twitter.post.length;
    }
    if (content.email?.content) {
      content.email.wordCount = content.email.content.split(' ').length;
    }
    if (content.blog?.summary) {
      content.blog.wordCount = content.blog.summary.split(' ').length;
    }

    return content as GeneratedContent;
  }

  async processUrl(url: string): Promise<string> {
    // Basic URL content extraction - can be enhanced with cheerio for web scraping
    try {
      const response = await fetch(url);
      const html = await response.text();
      
      // Simple text extraction (remove HTML tags)
      const textContent = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      
      // Return first 2000 characters to avoid token limits
      return textContent.substring(0, 2000);
    } catch (error) {
      throw new Error('Failed to process URL. Please check the URL and try again.');
    }
  }
}

export const contentProcessor = new ContentProcessor();
