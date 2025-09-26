import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ImovelDescriptionCardProps {
  description: string;
}

export function ImovelDescriptionCard({ description }: ImovelDescriptionCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Descrição</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}