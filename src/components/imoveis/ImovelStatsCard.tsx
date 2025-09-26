import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Imovel } from "@/types/imovel";
// import { TrendingUp } from "lucide-react"; // Removido pois não é utilizado

interface ImovelStatsCardProps {
  imovel: Imovel;
}

export function ImovelStatsCard({ imovel }: ImovelStatsCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Estatísticas</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Visitas:</span>
          <span className="font-medium">{imovel.visitas}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Interessados:</span>
          <span className="font-medium">{imovel.interessados}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Online há:</span>
          <span className="font-medium">{imovel.dias_online} dias</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Rentabilidade:</span>
          <span className="font-medium text-success">{imovel.rentabilidade}%</span>
        </div>
      </CardContent>
    </Card>
  );
}