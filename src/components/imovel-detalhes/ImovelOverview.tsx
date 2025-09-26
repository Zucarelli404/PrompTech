import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";
import { Imovel } from "@/types/imovel";

interface ImovelOverviewProps {
  imovel: Imovel;
}

export function ImovelOverview({ imovel }: ImovelOverviewProps) {
  return (
    <Card>
      <div className="aspect-video bg-muted relative overflow-hidden rounded-t-lg">
        <img 
          src={imovel.image_url || "/placeholder.svg"} 
          alt={imovel.titulo}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <Badge variant={imovel.status === 'venda' ? 'default' : 'secondary'}>
            {imovel.status === 'venda' ? 'Venda' : 'Aluguel'}
          </Badge>
          <Badge variant="outline" className="bg-background/80">
            {imovel.categoria}
          </Badge>
        </div>
      </div>
      <CardHeader>
        <CardTitle className="text-2xl">{imovel.titulo}</CardTitle>
        <div className="flex items-center text-muted-foreground">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{imovel.endereco}</span>
        </div>
      </CardHeader>
    </Card>
  );
}