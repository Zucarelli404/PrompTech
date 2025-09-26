import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calculator, DollarSign } from "lucide-react";
import { Imovel } from "@/types/imovel";
import { useTranslation } from "react-i18next"; // Importar useTranslation

interface ImovelFinancingTabProps {
  imovel: Imovel;
  formatarPreco: (preco: number, status: string) => string;
}

export function ImovelFinancingTab({ imovel, formatarPreco }: ImovelFinancingTabProps) {
  const { t } = useTranslation('common'); // Inicializar useTranslation

  return (
    <div className="space-y-6">
      {imovel.status === 'venda' ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              {t("simulation_financing")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold">{t("payment_options")}</h4>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">{t("cash")}</span>
                      <Badge variant="secondary">{t("discount")} 8%</Badge>
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      {formatarPreco(imovel.preco * 0.92, 'venda')}
                    </div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">{t("financing_60x")}</span>
                      <Badge variant="outline">{t("rate_per_year")} 8.5% {t("rate_per_year")}</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="text-lg font-semibold">
                        {t("down_payment")} {formatarPreco(imovel.financiamento_entrada, 'venda')}
                      </div>
                      <div className="text-lg font-semibold">
                        + 60x {t("installments_of")} {formatarPreco(imovel.financiamento_parcelas_60x, 'aluguel')}
                      </div>
                    </div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">{t("financing_120x")}</span>
                      <Badge variant="outline">{t("rate_per_year")} 9.2% {t("rate_per_year")}</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="text-lg font-semibold">
                        {t("down_payment")} {formatarPreco(imovel.financiamento_entrada, 'venda')}
                      </div>
                      <div className="text-lg font-semibold">
                        + 120x {t("installments_of")} {formatarPreco(imovel.financiamento_parcelas_120x, 'aluguel')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold">{t("requirements")}</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("minimum_proven_income")}:</span>
                    <span className="font-medium">{formatarPreco(imovel.financiamento_renda_minima, 'aluguel')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("minimum_down_payment")}:</span>
                    <span className="font-medium">20% {t("of_value")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("fgts")}:</span>
                    <span className="font-medium text-success">{t("accepted")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("government_subsidy")}:</span>
                    <span className="font-medium text-success">{t("available")}</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <h5 className="font-medium mb-2">{t("required_documents")}</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>{t("rg_cpf")}</li>
                    <li>{t("proof_of_income")}</li>
                    <li>{t("bank_statements_3_months")}</li>
                    <li>{t("income_tax_declaration")}</li>
                    <li>{t("proof_of_residence")}</li>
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
              {t("rental_information")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold">{t("monthly_costs")}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>{t("rent_label")}</span>
                    <span className="font-medium">{formatarPreco(imovel.preco, 'aluguel')}</span>
                  </div>
                  {imovel.condominio > 0 && (
                    <div className="flex justify-between">
                      <span>{t("condominium")}</span>
                      <span className="font-medium">{formatarPreco(imovel.condominio, 'aluguel')}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>{t("iptu")}</span>
                    <span className="font-medium">{formatarPreco(imovel.iptu, 'aluguel')}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2 font-semibold">
                    <span>{t("total")}</span>
                    <span>{formatarPreco(imovel.preco + (imovel.condominio || 0) + imovel.iptu, 'aluguel')}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold">{t("requirements")}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>{t("minimum_income")}:</span>
                    <span className="font-medium">{formatarPreco(imovel.preco * 3, 'aluguel')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t("deposit")}:</span>
                    <span className="font-medium">3 {t("rent_deposits")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t("guarantor")}:</span>
                    <span className="font-medium">{t("necessary")}</span>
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