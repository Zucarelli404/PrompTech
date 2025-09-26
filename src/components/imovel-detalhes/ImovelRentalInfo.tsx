import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign } from "lucide-react";
import { Imovel } from "@/types/imovel";

interface ImovelRentalInfoProps {
  imovel: Imovel;
  formatarPreco: (preco: number, status: string) => string;
}

export function ImovelRentalInfo({ imovel, formatarPreco }: ImovelRentalInfoProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Informações de Locação
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold">Custos Mensais</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Aluguel:</span>
                <span className="font-medium">{formatarPreco(imovel.preco, 'aluguel')}</span>
              </div>
              {imovel.condominio > 0 && (
                <div className="flex justify-between">
                  <span>Condomínio:</span>
                  <span className="font-medium">{formatarPreco(imovel.condominio, 'aluguel')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>IPTU:</span>
                <span className="font-medium">{formatarPreco(imovel.iptu, 'aluguel')}</span>
              </div>
              <div className="flex justify-between border-t pt-2 font-semibold">
                <span>Total:</span>
                <span>{formatarPreco(imovel.preco + (imovel.condominio || 0) + imovel.iptu, 'aluguel')}</span>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Requisitos</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Renda mínima:</span>
                <span className="font-medium">{formatarPreco(imovel.preco * 3, 'aluguel')}</span>
              </div>
              <div className="flex justify-between">
                <span>Caução:</span>
                <span className="font-medium">3 aluguéis</span>
              </div>
              <div className="flex justify-between">
                <span>Fiador:</span>
                <span className="font-medium">Necessário</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}