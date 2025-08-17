# ContentCraft AI

An AI-powered content repurposing tool that transforms any input content into platform-specific formats for social media and marketing.

## Features

- Transform content into 8 different platform formats:
  - Instagram Posts (with hashtags)
  - LinkedIn Posts (professional tone)
  - Twitter/X Posts (under 280 characters)
  - YouTube Video titles and descriptions
  - Email Newsletter paragraphs
  - Infographic outlines
  - Blog post summaries
  - TikTok/Reel scripts

- Multiple input methods:
  - Direct text input
  - File upload (TXT, MD)
  - URL processing

- Customizable tone and niche settings
- Export functionality for all generated content

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express.js
- **UI**: Tailwind CSS + Shadcn/ui components
- **AI**: Google Gemini API (Gemini-2.5-pro)
- **Database**: In-memory storage (can be upgraded to PostgreSQL)

## Local Development Setup

### Prerequisites

- Node.js 18+ installed
- A Google Gemini API key (get one at https://aistudio.google.com)

### Installation

1. **Clone or download this project**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   NODE_ENV=development
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and go to `http://localhost:5000`

### Environment Variables

- `GEMINI_API_KEY` - Your Google Gemini API key (required)
- `NODE_ENV` - Set to "development" for local development

### Getting a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com)
2. Sign in with your Google account
3. Click "Get API key" in the left sidebar
4. Create a new API key
5. Copy the key (it will look like: `AIzaSyC-abc123...`)

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Application pages
│   │   ├── lib/            # Utilities and configurations
│   │   └── hooks/          # Custom React hooks
├── server/                 # Backend Express application
│   ├── services/           # Business logic services
│   ├── routes.ts           # API routes
│   └── storage.ts          # Data storage interface
├── shared/                 # Shared types and schemas
└── package.json           # Dependencies and scripts
```

## Available Scripts

- `npm run dev` - Start development server (frontend + backend)
- `npm run build` - Build for production
- `npm run start` - Start production server

## API Endpoints

- `POST /api/content/generate` - Generate content from text
- `POST /api/content/generate-from-url` - Generate content from URL
- `POST /api/content/generate-from-file` - Generate content from file upload
- `GET /api/content/:id` - Retrieve previous content generation

## Customization

### Adding New Platforms

1. Update the `GeneratedContent` interface in `shared/schema.ts`
2. Modify the prompt in `server/services/contentProcessor.ts`
3. Add a new `PlatformCard` in `client/src/components/ContentOutput.tsx`

### Changing AI Provider

The app currently uses Google Gemini. To switch to another provider:

1. Update the service in `server/services/`
2. Modify the content processor to use the new service
3. Update environment variables as needed

## Deployment

This application is designed to work on any Node.js hosting platform:

- **Vercel**: Works out of the box with the Vite setup
- **Netlify**: Supports Node.js functions
- **Railway/Render**: Full-stack Node.js hosting
- **Replit**: Already configured for Replit deployment

## License

MIT License - feel free to use this project for personal or commercial purposes.

Author
Developed by Manojkumar B G – Passionate about building real-time web applications.
