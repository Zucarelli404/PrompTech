import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Bath, 
  Bed, 
  Car, 
  Home,
} from "lucide-react";
import { Imovel } from "@/types/imovel";
import { formatarPreco } from "@/lib/utils";
import { useTranslation } from "react-i18next"; // Importar useTranslation

interface ImovelMainInfoProps {
  imovel: Imovel;
}

export function ImovelMainInfo({ imovel }: ImovelMainInfoProps) {
  const { t } = useTranslation('common'); // Inicializar useTranslation

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card>
          <div className="aspect-video bg-muted relative overflow-hidden rounded-t-lg">
            <img 
              src={imovel.image_url || "/placeholder.svg"} 
              alt={imovel.titulo}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 flex gap-2">
              <Badge variant={imovel.status === 'venda' ? 'default' : 'secondary'}>
                {imovel.status === 'venda' ? t("sale") : t("rent")}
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
      </div>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl text-primary">
              {formatarPreco(imovel.preco, imovel.status)}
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
                  <span>{imovel.quartos} {t("bedrooms")}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Bath className="h-4 w-4 text-muted-foreground" />
                <span>{imovel.banheiros} {t("bathrooms")}</span>
              </div>
              {imovel.vagas > 0 && (
                <div className="flex items-center gap-2">
                  <Car className="h-4 w-4 text-muted-foreground" />
                  <span>{imovel.vagas} {t("parking_spaces")}</span>
                </div>
              )}
            </div>
            
            {imovel.status === 'venda' && (
              <div className="space-y-2 text-sm border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("down_payment")} (20%):</span>
                  <span className="font-medium">{formatarPreco(imovel.financiamento_entrada, 'venda')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">120x {t("installments_of")}:</span>
                  <span className="font-medium">{formatarPreco(imovel.financiamento_parcelas_120x, 'aluguel')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("minimum_income")}:</span>
                  <span className="font-medium">{formatarPreco(imovel.financiamento_renda_minima, 'aluguel')}</span>
                </div>
              </div>
            )}

            {(imovel.condominio > 0 || imovel.iptu > 0) && (
              <div className="space-y-1 text-sm border-t pt-4 mt-4">
                {imovel.condominio > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("condominium")}:</span>
                    <span>{formatarPreco(imovel.condominio, 'aluguel')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("iptu")}:</span>
                  <span>{formatarPreco(imovel.iptu, 'aluguel')}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}