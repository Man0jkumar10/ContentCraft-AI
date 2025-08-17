import { useState } from "react";
import { ContentInput } from "@/components/ContentInput";
import { ContentOutput } from "@/components/ContentOutput";
import { GeneratedContent } from "@shared/schema";
import { Sparkles } from "lucide-react";
import aboutus from "./about"

export default function Home() {
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleContentGenerated = (content: GeneratedContent) => {
    setGeneratedContent(content);
    setIsGenerating(false);
  };

  const handleGenerationStart = () => {
    setIsGenerating(true);
  };

  const handleGenerationError = () => {
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50" data-testid="header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <Sparkles className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900" data-testid="app-title">ContentCraft AI</h1>
                <p className="text-xs text-gray-500">Repurpose content across all platforms</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="/" className="text-gray-600 hover:text-primary transition-colors">Home</a>
              <a href="/aboutus" className="text-gray-600 hover:text-primary transition-colors">About Me</a>
              {/* <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                Sign In
              </button> */}
            </nav>
            
            <button className="md:hidden" data-testid="mobile-menu-button">
              <i className="fas fa-bars text-gray-600"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12" data-testid="hero-section">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Transform Your Content Into{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              8 Platform-Ready
            </span>{" "}
            Formats
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Upload any content and watch AI repurpose it into engaging posts for Instagram, LinkedIn, Twitter, YouTube, and more. Save hours of manual work.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-1">
            <ContentInput
              onContentGenerated={handleContentGenerated}
              onGenerationStart={handleGenerationStart}
              onGenerationError={handleGenerationError}
              isGenerating={isGenerating}
            />
          </div>

          {/* Output Panel */}
          <div className="lg:col-span-2">
            <ContentOutput 
              generatedContent={generatedContent}
              isGenerating={isGenerating}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <Sparkles className="text-white text-lg" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">ContentCraft AI</h3>
              </div>
              <p className="text-gray-600 max-w-md">
                Transform any content into engaging posts for all social media platforms. Save time, increase engagement, and grow your audience with AI-powered content repurposing.
              </p>
            </div>
            
            {/* <div>
              <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div> */}
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">© 2025 Manojkumar B G. All rights reserved.</p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a href="mailto:yourgmail@gmail.com" className="text-gray-400 hover:text-primary transition-colors">
              <i className="fas fa-envelope"></i>
              </a>
              <a href="https://www.linkedin.com/in/manojkumarx127/" className="text-gray-400 hover:text-primary transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://github.com/Man0jkumar10/" className="text-gray-400 hover:text-primary transition-colors">
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
