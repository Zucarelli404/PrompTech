import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "react-i18next"; // Importar useTranslation

interface ClientFiltersProps {
  filters: {
    status: string;
    cidade: string;
    tipologia: string;
    faixaRenda: string;
    origem: string;
    timeframe: string;
  };
  onFilterChange: (key: string, value: string) => void;
}

export function ClientFilters({ filters, onFilterChange }: ClientFiltersProps) {
  const { t } = useTranslation('common'); // Inicializar useTranslation

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="space-y-2">
        <Label htmlFor="status">{t("lead_status")}</Label>
        <Select
          value={filters.status}
          onValueChange={(value) => onFilterChange("status", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("all_statuses")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("all")}</SelectItem>
            <SelectItem value="novo">{t("new")}</SelectItem>
            <SelectItem value="qualificado">{t("qualified")}</SelectItem>
            <SelectItem value="visita">{t("visit_scheduled")}</SelectItem>
            <SelectItem value="proposta">{t("proposal_sent")}</SelectItem>
            <SelectItem value="ganho">{t("won")}</SelectItem>
            <SelectItem value="perdido">{t("lost")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="cidade">{t("city")}</Label>
        <Select
          value={filters.cidade}
          onValueChange={(value) => onFilterChange("cidade", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("all_cities")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("all")}</SelectItem>
            <SelectItem value="sao-paulo">{t("sao_paulo")}</SelectItem>
            <SelectItem value="rio-janeiro">{t("rio_de_janeiro")}</SelectItem>
            <SelectItem value="belo-horizonte">{t("belo_horizonte")}</SelectItem>
            <SelectItem value="curitiba">{t("curitiba")}</SelectItem>
            <SelectItem value="porto-alegre">{t("porto_alegre")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tipologia">{t("typology")}</Label>
        <Select
          value={filters.tipologia}
          onValueChange={(value) => onFilterChange("tipologia", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("all_typologies")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("all")}</SelectItem>
            <SelectItem value="studio">{t("studio")}</SelectItem>
            <SelectItem value="1-quarto">{t("1_bedroom")}</SelectItem>
            <SelectItem value="2-quartos">{t("2_bedrooms")}</SelectItem>
            <SelectItem value="3-quartos">{t("3_bedrooms")}</SelectItem>
            <SelectItem value="4-quartos">{t("4_plus_bedrooms")}</SelectItem>
            <SelectItem value="casa">{t("house")}</SelectItem>
            <SelectItem value="cobertura">{t("penthouse")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="faixaRenda">{t("income_range")}</Label>
        <Select
          value={filters.faixaRenda}
          onValueChange={(value) => onFilterChange("faixaRenda", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("all_income_ranges")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("all")}</SelectItem>
            <SelectItem value="ate-5k">{t("up_to_5k")}</SelectItem>
            <SelectItem value="5k-10k">{t("5k_10k")}</SelectItem>
            <SelectItem value="10k-20k">{t("10k_20k")}</SelectItem>
            <SelectItem value="20k-50k">{t("20k_50k")}</SelectItem>
            <SelectItem value="acima-50k">{t("above_50k")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="origem">{t("origin_channel")}</Label>
        <Select
          value={filters.origem}
          onValueChange={(value) => onFilterChange("origem", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("all_channels")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("all")}</SelectItem>
            <SelectItem value="meta">{t("meta_ads")}</SelectItem>
            <SelectItem value="google">{t("google_ads")}</SelectItem>
            <SelectItem value="instagram">{t("instagram")}</SelectItem>
            <SelectItem value="tiktok">{t("tiktok")}</SelectItem>
            <SelectItem value="olx">{t("olx")}</SelectItem>
            <SelectItem value="site">{t("direct_site")}</SelectItem>
            <SelectItem value="indicacao">{t("referral")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="timeframe">{t("purchase_timeframe")}</Label>
        <Select
          value={filters.timeframe}
          onValueChange={(value) => onFilterChange("timeframe", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("all_timeframes")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("all")}</SelectItem>
            <SelectItem value="imediato">{t("immediate")}</SelectItem>
            <SelectItem value="3-meses">{t("up_to_3_months")}</SelectItem>
            <SelectItem value="6-meses">{t("3_6_months")}</SelectItem>
            <SelectItem value="mais-6">{t("more_than_6_months")}</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}