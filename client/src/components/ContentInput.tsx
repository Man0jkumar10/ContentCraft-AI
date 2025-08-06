import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { GeneratedContent, ContentGenerationRequest } from "@shared/schema";
import { Upload, Link, Edit, Sparkles, Loader2 } from "lucide-react";

interface ContentInputProps {
  onContentGenerated: (content: GeneratedContent) => void;
  onGenerationStart: () => void;
  onGenerationError: () => void;
  isGenerating: boolean;
}

export function ContentInput({ onContentGenerated, onGenerationStart, onGenerationError, isGenerating }: ContentInputProps) {
  const [activeTab, setActiveTab] = useState<"text" | "file" | "url">("text");
  const [content, setContent] = useState("");
  const [url, setUrl] = useState("");
  const [tone, setTone] = useState<string>("");
  const [niche, setNiche] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const toneOptions = [
    "Professional",
    "Casual & Fun", 
    "Gen Z",
    "Formal",
    "Motivational",
    "Educational"
  ];

  const nicheOptions = [
    "Technology",
    "Business & Finance",
    "Health & Fitness", 
    "Fashion & Beauty",
    "Food & Cooking",
    "Travel",
    "Education",
    "Entertainment"
  ];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      const allowedTypes = ['.txt', '.md'];
      const fileExtension = '.' + selectedFile.name.split('.').pop()?.toLowerCase();
      
      if (allowedTypes.includes(fileExtension)) {
        setFile(selectedFile);
      } else {
        toast({
          title: "Unsupported file type",
          description: "Please upload TXT or MD files only.",
          variant: "destructive",
        });
      }
    }
  };

  const handleGenerate = async () => {
    if (!tone || !niche) {
      toast({
        title: "Missing preferences",
        description: "Please select both tone and niche before generating content.",
        variant: "destructive",
      });
      return;
    }

    onGenerationStart();

    try {
      let response;

      if (activeTab === "text") {
        if (!content.trim()) {
          toast({
            title: "No content provided",
            description: "Please enter some content to transform.",
            variant: "destructive",
          });
          onGenerationError();
          return;
        }

        response = await apiRequest("POST", "/api/content/generate", {
          content: content.trim(),
          tone,
          niche,
        });
      } else if (activeTab === "url") {
        if (!url.trim()) {
          toast({
            title: "No URL provided",
            description: "Please enter a URL to process.",
            variant: "destructive",
          });
          onGenerationError();
          return;
        }

        response = await apiRequest("POST", "/api/content/generate-from-url", {
          url: url.trim(),
          tone,
          niche,
        });
      } else if (activeTab === "file") {
        if (!file) {
          toast({
            title: "No file selected",
            description: "Please select a file to upload.",
            variant: "destructive",
          });
          onGenerationError();
          return;
        }

        const formData = new FormData();
        formData.append("file", file);
        formData.append("tone", tone);
        formData.append("niche", niche);

        const res = await fetch("/api/content/generate-from-file", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          throw new Error(`${res.status}: ${res.statusText}`);
        }

        response = res;
      }

      if (response) {
        const result = await response.json();
        
        if (result.success) {
          onContentGenerated(result.data);
          toast({
            title: "Content generated successfully!",
            description: "Your content has been repurposed for 8 different platforms.",
          });
        } else {
          throw new Error(result.error || "Failed to generate content");
        }
      }
    } catch (error) {
      console.error("Generation error:", error);
      toast({
        title: "Generation failed",
        description: error instanceof Error ? error.message : "Failed to generate content. Please try again.",
        variant: "destructive",
      });
      onGenerationError();
    }
  };

  return (
    <Card className="sticky top-24" data-testid="content-input-panel">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6" data-testid="input-panel-title">
          Content Input
        </h3>

        {/* Input Method Tabs */}
        <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg" data-testid="input-method-tabs">
          <button
            onClick={() => setActiveTab("text")}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
              activeTab === "text"
                ? "bg-white text-primary shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
            data-testid="tab-text"
          >
            <Edit className="inline w-4 h-4 mr-2" />
            Text
          </button>
          <button
            onClick={() => setActiveTab("file")}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
              activeTab === "file"
                ? "bg-white text-primary shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
            data-testid="tab-file"
          >
            <Upload className="inline w-4 h-4 mr-2" />
            Upload
          </button>
          <button
            onClick={() => setActiveTab("url")}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
              activeTab === "url"
                ? "bg-white text-primary shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
            data-testid="tab-url"
          >
            <Link className="inline w-4 h-4 mr-2" />
            URL
          </button>
        </div>

        {/* Text Input Tab */}
        {activeTab === "text" && (
          <div className="mb-6" data-testid="text-input-content">
            <Textarea
              placeholder="Paste your content here... (blog post, article, transcript, ideas, etc.)"
              className="h-40 resize-none"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              data-testid="textarea-content"
            />
          </div>
        )}

        {/* File Upload Tab */}
        {activeTab === "file" && (
          <div className="mb-6" data-testid="file-input-content">
            <div 
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
              data-testid="file-drop-zone"
            >
              <Upload className="mx-auto text-3xl text-gray-400 mb-4 w-12 h-12" />
              <p className="text-gray-600 mb-2">
                {file ? file.name : "Drop files here or click to upload"}
              </p>
              <p className="text-sm text-gray-500">Supports: TXT, MD files</p>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".txt,.md"
                onChange={handleFileSelect}
                data-testid="file-input"
              />
            </div>
          </div>
        )}

        {/* URL Input Tab */}
        {activeTab === "url" && (
          <div className="mb-6" data-testid="url-input-content">
            <Input
              type="url"
              placeholder="https://example.com/video-or-article"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              data-testid="input-url"
            />
            <p className="text-sm text-gray-500 mt-2">
              Supports: YouTube, Vimeo, articles, and more
            </p>
          </div>
        )}

        {/* Preferences */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tone</label>
            <Select value={tone} onValueChange={setTone} data-testid="select-tone">
              <SelectTrigger>
                <SelectValue placeholder="Select tone" />
              </SelectTrigger>
              <SelectContent>
                {toneOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Niche</label>
            <Select value={niche} onValueChange={setNiche} data-testid="select-niche">
              <SelectTrigger>
                <SelectValue placeholder="Select niche" />
              </SelectTrigger>
              <SelectContent>
                {nicheOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all duration-200"
          size="lg"
          data-testid="button-generate"
        >
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              AI is crafting your content...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Content
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
