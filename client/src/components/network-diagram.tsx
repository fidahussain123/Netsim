import { Card, CardContent } from "@/components/ui/card";

interface NetworkDiagramProps {
  location: string;
  ascii: string;
}

export function NetworkDiagram({ location, ascii }: NetworkDiagramProps) {
  return (
    <Card data-testid={`card-diagram-${location}`}>
      <CardContent className="p-6">
        <pre className="overflow-x-auto text-xs font-mono leading-relaxed text-foreground" data-testid={`diagram-${location}`}>
          {ascii}
        </pre>
      </CardContent>
    </Card>
  );
}
