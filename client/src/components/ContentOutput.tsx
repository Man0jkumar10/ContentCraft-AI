import { GeneratedContent } from "@shared/schema";
import { PlatformCard } from "./PlatformCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, RefreshCw, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ContentOutputProps {
  generatedContent: GeneratedContent | null;
  isGenerating: boolean;
}

export function ContentOutput({ generatedContent, isGenerating }: ContentOutputProps) {
  const { toast } = useToast();

  const handleExportAll = () => {
    if (!generatedContent) return;

    const exportData = JSON.stringify(generatedContent, null, 2);
    const blob = new Blob([exportData], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "generated-content.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Content exported successfully!",
      description: "Your generated content has been downloaded as a JSON file.",
    });
  };

  const handleShare = async () => {
    if (!generatedContent) return;

    try {
      await navigator.share({
        title: "Generated Content - ContentCraft AI",
        text: "Check out this AI-generated content for multiple platforms!",
        url: window.location.href,
      });
    } catch (error) {
      // Fallback to copying URL to clipboard
      await navigator.clipboard.writeText(window.location.href);
      toast({
        title: "URL copied to clipboard!",
        description: "Share this link with others.",
      });
    }
  };

  if (isGenerating) {
    return (
      <div className="space-y-6" data-testid="content-output-loading">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Generated Content</h3>
        </div>

        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
            <p className="text-lg font-medium text-primary">AI is crafting your content...</p>
            <p className="text-sm text-gray-600 mt-2">This usually takes 10-30 seconds</p>
          </div>
        </div>
      </div>
    );
  }

  if (!generatedContent) {
    return (
      <div className="space-y-6" data-testid="content-output-empty">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Generated Content</h3>
        </div>

        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Download className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-medium text-gray-900 mb-2">No content generated yet</h4>
          <p className="text-gray-600">
            Enter your content and preferences in the panel to get started with AI-powered repurposing.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="content-output-results">
      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900" data-testid="results-title">
          Generated Content
        </h3>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportAll}
            data-testid="button-export"
          >
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            data-testid="button-share"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Platform Content Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PlatformCard
          platform="Instagram Post"
          icon="instagram"
          color="from-pink-500 to-purple-600"
          bgColor="from-pink-50 to-purple-50"
          content={generatedContent.instagram.caption}
          metadata={`${generatedContent.instagram.characterCount} characters • ${generatedContent.instagram.hashtags.length} hashtags`}
          data-testid="platform-instagram"
        />

        <PlatformCard
          platform="LinkedIn Post"
          icon="linkedin"
          color="from-blue-600 to-indigo-700"
          bgColor="from-blue-50 to-indigo-50"
          content={generatedContent.linkedin.post}
          metadata={`${generatedContent.linkedin.characterCount} characters • Professional tone`}
          data-testid="platform-linkedin"
        />

        <PlatformCard
          platform="Twitter/X Post"
          icon="twitter"
          color="from-gray-800 to-black"
          bgColor="from-gray-50 to-slate-50"
          content={generatedContent.twitter.post}
          metadata={`${generatedContent.twitter.characterCount}/280 characters`}
          data-testid="platform-twitter"
        />

        <PlatformCard
          platform="YouTube Video"
          icon="youtube"
          color="from-red-600 to-red-700"
          bgColor="from-red-50 to-orange-50"
          content={
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">Title</label>
                <div className="text-sm font-semibold text-gray-900 mt-1">
                  {generatedContent.youtube.title}
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">Description</label>
                <div className="text-sm text-gray-800 leading-relaxed mt-1">
                  {generatedContent.youtube.description}
                </div>
              </div>
            </div>
          }
          metadata="SEO optimized"
          data-testid="platform-youtube"
        />

        <PlatformCard
          platform="Email Newsletter"
          icon="envelope"
          color="from-green-600 to-emerald-700"
          bgColor="from-green-50 to-emerald-50"
          content={generatedContent.email.content}
          metadata={`${generatedContent.email.wordCount} words • Friendly tone`}
          data-testid="platform-email"
        />

        <PlatformCard
          platform="Infographic Outline"
          icon="chart-bar"
          color="from-purple-600 to-pink-600"
          bgColor="from-purple-50 to-pink-50"
          content={
            <div className="space-y-3">
              <div className="font-medium text-gray-900 mb-3">{generatedContent.infographic.title}</div>
              {generatedContent.infographic.points.map((point, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </div>
                  <div className="text-sm text-gray-800">{point}</div>
                </div>
              ))}
            </div>
          }
          metadata={`${generatedContent.infographic.points.length} data points • Visual-ready format`}
          data-testid="platform-infographic"
        />

        <PlatformCard
          platform="Blog Post Summary"
          icon="blog"
          color="from-indigo-600 to-blue-700"
          bgColor="from-indigo-50 to-blue-50"
          content={generatedContent.blog.summary}
          metadata={`${generatedContent.blog.wordCount} words • SEO optimized`}
          data-testid="platform-blog"
        />

        <PlatformCard
          platform="TikTok/Reel Script"
          icon="tiktok"
          color="from-pink-500 to-red-500"
          bgColor="from-black to-gray-800"
          textColor="text-white"
          content={
            <div className="space-y-2">
              <div><strong>Hook (0-3s):</strong> {generatedContent.tiktok.hook}</div>
              <div><strong>Problem (3-8s):</strong> {generatedContent.tiktok.problem}</div>
              <div><strong>Solution (8-20s):</strong> {generatedContent.tiktok.solution}</div>
              <div><strong>CTA (20-30s):</strong> {generatedContent.tiktok.cta}</div>
            </div>
          }
          metadata={`${generatedContent.tiktok.duration} • Hook-Problem-Solution-CTA format`}
          data-testid="platform-tiktok"
        />
      </div>

      {/* Success Message */}
      <Card className="bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Content Generated Successfully!</h4>
              <p className="text-sm text-gray-600">Your content has been repurposed for 8 different platforms</p>
            </div>
            <Button 
              onClick={handleExportAll}
              className="bg-primary hover:bg-primary/90"
              data-testid="button-download-all"
            >
              <Download className="w-4 h-4 mr-2" />
              Download All
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
