import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calculator, DollarSign } from "lucide-react";
import { Imovel } from "@/types/imovel";

interface ImovelFinancingTabProps {
  imovel: Imovel;
  formatarPreco: (preco: number, status: string) => string;
}

export function ImovelFinancingTab({ imovel, formatarPreco }: ImovelFinancingTabProps) {
  return (
    <div className="space-y-6">
      {imovel.status === 'venda' ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Simulação de Financiamento
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold">Opções de Pagamento</h4>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">À Vista</span>
                      <Badge variant="secondary">Desconto 8%</Badge>
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      {formatarPreco(imovel.preco * 0.92, 'venda')}
                    </div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Financiamento 60x</span>
                      <Badge variant="outline">Taxa 8.5% a.a.</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="text-lg font-semibold">
                        Entrada: {formatarPreco(imovel.financiamento_entrada, 'venda')}
                      </div>
                      <div className="text-lg font-semibold">
                        + 60x de {formatarPreco(imovel.financiamento_parcelas_60x, 'aluguel')}
                      </div>
                    </div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Financiamento 120x</span>
                      <Badge variant="outline">Taxa 9.2% a.a.</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="text-lg font-semibold">
                        Entrada: {formatarPreco(imovel.financiamento_entrada, 'venda')}
                      </div>
                      <div className="text-lg font-semibold">
                        + 120x de {formatarPreco(imovel.financiamento_parcelas_120x, 'aluguel')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold">Requisitos</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Renda mínima comprovada:</span>
                    <span className="font-medium">{formatarPreco(imovel.financiamento_renda_minima, 'aluguel')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Entrada mínima:</span>
                    <span className="font-medium">20% do valor</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">FGTS:</span>
                    <span className="font-medium text-success">Aceito</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subsídio Gov.:</span>
                    <span className="font-medium text-success">Disponível</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <h5 className="font-medium mb-2">Documentos Necessários:</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• RG e CPF</li>
                    <li>• Comprovante de renda</li>
                    <li>• Extratos bancários (3 meses)</li>
                    <li>• Declaração de Imposto de Renda</li>
                    <li>• Comprovante de residência</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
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
      )}
    </div>
  );
}