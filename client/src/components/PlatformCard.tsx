import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface PlatformCardProps {
  platform: string;
  icon: string;
  color: string;
  bgColor: string;
  content: ReactNode;
  metadata: string;
  textColor?: string;
  "data-testid"?: string;
}

const getIconClass = (icon: string): string => {
  const iconMap: Record<string, string> = {
    instagram: "fab fa-instagram",
    linkedin: "fab fa-linkedin-in", 
    twitter: "fab fa-twitter",
    youtube: "fab fa-youtube",
    envelope: "fas fa-envelope",
    "chart-bar": "fas fa-chart-bar",
    blog: "fas fa-blog",
    tiktok: "fab fa-tiktok",
  };
  return iconMap[icon] || "fas fa-star";
};

export function PlatformCard({ 
  platform, 
  icon, 
  color, 
  bgColor, 
  content, 
  metadata,
  textColor = "text-gray-900",
  "data-testid": dataTestId
}: PlatformCardProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      let textContent = "";
      
      if (typeof content === "string") {
        textContent = content;
      } else {
        // For complex content, extract text from React nodes
        const element = document.createElement("div");
        element.innerHTML = content?.toString() || "";
        textContent = element.textContent || "";
      }

      await navigator.clipboard.writeText(textContent);
      setCopied(true);
      
      toast({
        title: "Copied to clipboard!",
        description: `${platform} content has been copied.`,
      });

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Please try again or copy manually.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card 
      className="overflow-hidden hover:shadow-md transition-shadow"
      data-testid={dataTestId}
    >
      <div className={`flex items-center justify-between p-4 border-b border-gray-100 bg-gradient-to-r ${bgColor}`}>
        <div className="flex items-center space-x-3">
          <div className={`w-8 h-8 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center`}>
            <i className={`${getIconClass(icon)} text-white text-sm`}></i>
          </div>
          <h4 className={`font-semibold ${textColor === "text-white" ? "text-white" : "text-gray-900"}`}>
            {platform}
          </h4>
        </div>
        <Button 
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className={`${textColor === "text-white" ? "text-gray-300 hover:text-white" : "text-gray-500 hover:text-primary"} transition-colors`}
          data-testid={`button-copy-${platform.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
        >
          {copied ? (
            <Check className="w-4 h-4" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
      <CardContent className="p-4">
        <div className="text-sm text-gray-800 leading-relaxed mb-3">
          {content}
        </div>
        <div className="text-xs text-gray-500">
          {metadata}
        </div>
      </CardContent>
    </Card>
  );
}
