import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge"; // Removido pois não é utilizado
import { Home, Bed, Bath, Car /*, DollarSign*/ } from "lucide-react"; // Removido DollarSign
import { Imovel } from "@/types/imovel";
import { formatarPreco } from "@/lib/utils";

interface ImovelOverviewCardProps {
  imovel: Imovel;
}

export function ImovelOverviewCard({ imovel }: ImovelOverviewCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-3xl text-primary">
          {formatarPreco(imovel.preco, imovel.status)}
          {imovel.status === 'aluguel' && <span className="text-lg font-normal">/mês</span>}
        </CardTitle>
        <div className="text-muted-foreground">
          {formatarPreco(imovel.valor_m2, imovel.status)}/m²
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Home className="h-4 w-4 text-muted-foreground" />
            <span>{imovel.area}m²</span>
          </div>
          {imovel.quartos > 0 && (
            <div className="flex items-center gap-2">
              <Bed className="h-4 w-4 text-muted-foreground" />
              <span>{imovel.quartos} quartos</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Bath className="h-4 w-4 text-muted-foreground" />
            <span>{imovel.banheiros} banheiros</span>
          </div>
          {imovel.vagas > 0 && (
            <div className="flex items-center gap-2">
              <Car className="h-4 w-4 text-muted-foreground" />
              <span>{imovel.vagas} vagas</span>
            </div>
          )}
        </div>
        
        {imovel.status === 'venda' && (
          <div className="space-y-2 text-sm border-t pt-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Entrada (20%):</span>
              <span className="font-medium">{formatarPreco(imovel.financiamento_entrada, 'venda')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">120x de:</span>
              <span className="font-medium">{formatarPreco(imovel.financiamento_parcelas_120x, 'aluguel')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Renda mínima:</span>
              <span className="font-medium">{formatarPreco(imovel.financiamento_renda_minima, 'aluguel')}</span>
            </div>
          </div>
        )}

        {(imovel.condominio > 0 || imovel.iptu > 0) && (
          <div className="space-y-1 text-sm border-t pt-4 mt-4">
            {imovel.condominio > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Condomínio:</span>
                <span>{formatarPreco(imovel.condominio, 'aluguel')}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">IPTU:</span>
              <span>{formatarPreco(imovel.iptu, 'aluguel')}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}