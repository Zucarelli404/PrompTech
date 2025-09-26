import { useState } from "react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  Target, 
  TrendingUp, 
  PieChart,
  Filter,
  Plus,
  ChevronRight,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSegmentos } from "@/hooks/use-segmentos";
import { Segmento } from "@/types/segmento";
import { useTranslation } from "react-i18next"; // Importar useTranslation

export default function Segmentacao() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const [segmentoAtivo, setSegmentoAtivo] = useState("todos");

  const { data: segmentos, isLoading, isError, error } = useSegmentos();

  const safeSegmentos = segmentos || [];

  const metricas = [
    {
      title: t("total_segments"),
      value: isLoading ? "..." : (safeSegmentos.length || 0).toString(),
      description: t("active_in_system"),
      trend: "up" as const,
      trendValue: "+2",
      icon: <PieChart className="h-4 w-4" />,
    },
    {
      title: t("segmented_leads"),
      value: isLoading ? "..." : (safeSegmentos.reduce((acc, s) => acc + (s.leads_count || 0), 0) || 0).toLocaleString(),
      description: t("of_total"),
      trend: "up" as const,
      trendValue: "91.2%",
      variant: "success" as const,
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: t("average_conversion"),
      value: isLoading ? "..." : `${(safeSegmentos.reduce((acc, s) => acc + (s.taxa_conversao || 0), 0) / (safeSegmentos.length || 1) || 0).toFixed(1)}%`,
      description: t("between_segments"),
      trend: "up" as const,
      trendValue: "+4.1%",
      icon: <Target className="h-4 w-4" />,
    },
    {
      title: t("average_roi"),
      value: isLoading ? "..." : `${(safeSegmentos.reduce((acc, s) => acc + (s.roi || 0), 0) / (safeSegmentos.length || 1) || 0).toFixed(0)}%`,
      description: t("return_per_segment"),
      trend: "up" as const,
      trendValue: "+18.5%",
      icon: <TrendingUp className="h-4 w-4" />,
    },
  ];

  const criteriosSegmentacao = [
    { nome: "Faixa Etária", peso: 25, ativo: true },
    { nome: "Renda Mensal", peso: 30, ativo: true },
    { nome: "Localização", peso: 20, ativo: true },
    { nome: "Tipo de Imóvel", peso: 15, ativo: true },
    { nome: "Finalidade", peso: 10, ativo: false },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_segments")}</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center text-destructive">
        <PieChart className="h-12 w-12 mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("error_loading_segments")}</h2>
        <p className="text-muted-foreground mb-4">{error?.message || t("unexpected_error_occurred")}</p>
        <Button onClick={() => window.location.reload()}>{t("try_again")}</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              {t("segmentation_page")}
            </h1>
            <p className="text-muted-foreground">
              {t("lead_segment_analysis_management")}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              {t("filters")}
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              {t("new_segment")}
            </Button>
          </div>
        </div>

        {/* Métricas Gerais */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metricas.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        {/* Critérios de Segmentação */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              {t("segmentation_criteria")}
            </CardTitle>
            <CardDescription>
              {t("weights_auto_lead_classification")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {criteriosSegmentacao.map((criterio, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border transition-all duration-200 hover:shadow-md">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{criterio.nome}</p>
                      <Badge variant={criterio.ativo ? "default" : "secondary"}>
                        {criterio.ativo ? t("active") : t("inactive")}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{t("weight")} {criterio.peso}%</p>
                  </div>
                  <Progress value={criterio.peso} className="w-16" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Lista de Segmentos */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle>{t("active_segments")}</CardTitle>
            <CardDescription>
              {t("detailed_performance_by_client_group")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {safeSegmentos.map((segmento: Segmento) => (
                <div 
                  key={segmento.id}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer transition-all duration-200 hover:shadow-md",
                    segmentoAtivo === segmento.id && "bg-accent border-primary"
                  )}
                  onClick={() => setSegmentoAtivo(segmento.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${segmento.cor}`} />
                    <div className="space-y-1">
                      <h3 className="font-semibold">{segmento.nome}</h3>
                      <p className="text-sm text-muted-foreground">{segmento.descricao}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <p className="text-sm font-medium">{segmento.leads_count}</p>
                      <p className="text-xs text-muted-foreground">{t("leads")}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{segmento.taxa_conversao}%</p>
                      <p className="text-xs text-muted-foreground">{t("conversion")}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">R$ {((segmento.ticket_medio || 0) / 1000).toFixed(0)}k</p>
                      <p className="text-xs text-muted-foreground">{t("average_ticket")}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-success">{segmento.roi}%</p>
                      <p className="text-xs text-muted-foreground">ROI</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-primary">+{segmento.crescimento}%</p>
                      <p className="text-xs text-muted-foreground">{t("growth")}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Insights e Recomendações */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="transition-all duration-200 hover:scale-[1.005]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                {t("period_insights")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-lg bg-success/10 border border-success/20 transition-all duration-200 hover:shadow-md">
                <h4 className="font-medium text-success">{t("opportunity_identified")}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {t("segment_growth_message")}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:scale-[1.005]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                {t("recommended_actions")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 hover:shadow-md">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="flex-1">
                  <p className="font-medium text-sm">{t("create_sub_segment")}</p>
                  <p className="text-xs text-muted-foreground">{t("combine_profiles")}</p>
                </div>
                <Button size="sm" variant="outline">{t("execute")}</Button>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 hover:shadow-md">
                <div className="w-2 h-2 rounded-full bg-warning" />
                <div className="flex-1">
                  <p className="font-medium text-sm">{t("adjust_campaign")}</p>
                  <p className="text-xs text-muted-foreground">{t("focus_on_properties")}</p>
                </div>
                <Button size="sm" variant="outline">{t("execute")}</Button>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 hover:shadow-md">
                <div className="w-2 h-2 rounded-full bg-success" />
                <div className="flex-1">
                  <p className="font-medium text-sm">{t("expand_segment")}</p>
                  <p className="text-xs text-muted-foreground">{t("broaden_qualification_criteria")}</p>
                </div>
                <Button size="sm" variant="outline">{t("execute")}</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}