import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Copy, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { downloadTextFile } from "@/lib/downloads";

interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  showLineNumbers?: boolean;
}

export function CodeBlock({ code, filename, language = "cisco", showLineNumbers = true }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast({
        title: "Copied to clipboard",
        description: "Configuration copied successfully",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Could not copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleDownload = () => {
    if (filename) {
      downloadTextFile(code, filename);
      toast({
        title: "Download started",
        description: `Downloading ${filename}`,
      });
    }
  };

  const lines = code.split('\n');

  return (
    <Card className="overflow-hidden" data-testid={`code-block-${filename || 'config'}`}>
      {filename && (
        <div className="flex items-center justify-between border-b bg-muted/30 px-4 py-2">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-destructive/60"></div>
            <div className="h-3 w-3 rounded-full bg-chart-2/60"></div>
            <div className="h-3 w-3 rounded-full bg-chart-1/60"></div>
            <span className="ml-2 text-sm font-mono text-muted-foreground" data-testid={`filename-${filename}`}>
              {filename}
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={copyToClipboard}
              data-testid={`button-copy-${filename || 'config'}`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </>
              )}
            </Button>
            {filename && (
              <Button
                size="sm"
                variant="ghost"
                onClick={handleDownload}
                data-testid={`button-download-${filename}`}
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            )}
          </div>
        </div>
      )}
      <div className="overflow-x-auto bg-card">
        <pre className="p-4">
          <code className="text-sm font-mono leading-relaxed">
            {showLineNumbers ? (
              lines.map((line, index) => (
                <div key={index} className="table-row">
                  <span className="table-cell pr-4 text-right text-muted-foreground select-none w-12">
                    {index + 1}
                  </span>
                  <span className="table-cell text-foreground">{line}</span>
                </div>
              ))
            ) : (
              <span className="text-foreground">{code}</span>
            )}
          </code>
        </pre>
      </div>
    </Card>
  );
}
