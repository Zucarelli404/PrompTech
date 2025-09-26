import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Imovel } from "@/types/imovel";
import { useTranslation } from "react-i18next"; // Importar useTranslation

interface ImovelStatsCardProps {
  imovel: Imovel;
}

export function ImovelStatsCard({ imovel }: ImovelStatsCardProps) {
  const { t } = useTranslation('common'); // Inicializar useTranslation

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{t("statistics")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">{t("visits")}</span>
          <span className="font-medium">{imovel.visitas}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">{t("interested")}</span>
          <span className="font-medium">{imovel.interessados}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">{t("online_for")}</span>
          <span className="font-medium">{imovel.dias_online} {t("days")}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">{t("profitability")}</span>
          <span className="font-medium text-success">{imovel.rentabilidade}%</span>
        </div>
      </CardContent>
    </Card>
  );
}