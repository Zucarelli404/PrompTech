import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  MapPin, 
  TrendingUp, 
  TrendingDown,
  Users,
  Target,
  BarChart3,
  Activity,
  Zap,
  Loader2,
  Building2
} from "lucide-react";
import { useRegioesDemanda } from "@/hooks/use-regioes-demanda";
import { useInsightsMercado } from "@/hooks/use-insights-mercado";
import { useEstatisticasGeraisDemanda } from "@/hooks/use-estatisticas-gerais-demanda";
import { RegiaoDemanda } from "@/types/regiao_demanda";
import { InsightMercado } from "@/types/insight_mercado";
import { formatarPreco } from "@/lib/utils";
import { useTranslation } from "react-i18next"; // Importar useTranslation

export default function MapaDemanda() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const [filtroTendencia, setFiltroTendencia] = useState("todas");
  const [ordenacao, setOrdenacao] = useState("demanda");

  const { data: regioesDemanda, isLoading: isLoadingRegioes, isError: isErrorRegioes, error: errorRegioes } = useRegioesDemanda();
  const { data: insightsMercado, isLoading: isLoadingInsights, isError: isErrorInsights, error: errorInsights } = useInsightsMercado();
  const { data: estatisticasGerais, isLoading: isLoadingEstatisticas, isError: isErrorEstatisticas, error: errorEstatisticas } = useEstatisticasGeraisDemanda();

  const allLoading = isLoadingRegioes || isLoadingInsights || isLoadingEstatisticas;
  const anyError = isErrorRegioes || isErrorInsights || isErrorEstatisticas;
  const errorMessage = errorRegioes?.message || errorInsights?.message || errorEstatisticas?.message || t("unexpected_error_occurred");

  const regioesFiltradas = (regioesDemanda || [])
    .filter(regiao => filtroTendencia === "todas" || regiao.tendencia === filtroTendencia)
    .sort((a, b) => {
      switch (ordenacao) {
        case "demanda":
          return b.demanda - a.demanda;
        case "preco":
          return b.preco_medio - a.preco_medio;
        case "variacao":
          return b.variacao - a.variacao;
        default:
          return 0;
      }
    });

  const getTendenciaColor = (tendencia: string) => {
    switch (tendencia) {
      case "muito_alta":
        return "bg-success text-success-foreground";
      case "alta":
        return "bg-warning text-warning-foreground";
      case "media":
        return "bg-primary text-primary-foreground";
      case "baixa":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getTendenciaIcon = (tendencia: string) => {
    switch (tendencia) {
      case "muito_alta":
      case "alta":
        return <TrendingUp className="h-4 w-4" />;
      case "baixa":
        return <TrendingDown className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  if (allLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_demand_map_data")}</p>
      </div>
    );
  }

  if (anyError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("error_loading_data")}</h2>
        <p className="text-muted-foreground mb-4">{errorMessage}</p>
        <Button onClick={() => window.location.reload()}>{t("try_again")}</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{t("demand_map_page")}</h1>
          <p className="text-muted-foreground">
            {t("geographical_analysis_demand")}
          </p>
        </div>

        {/* Estatísticas Gerais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t("average_demand")}</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estatisticasGerais?.demanda_media_geral || 0}%</div>
              <p className="text-xs text-muted-foreground">
                {t("all_regions")}
              </p>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t("average_appreciation")}</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{estatisticasGerais?.variacao_media_precos || 0}%</div>
              <p className="text-xs text-muted-foreground">
                {t("last_year")}
              </p>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t("total_searches")}</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{(estatisticasGerais?.total_procuras || 0).toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {t("last_month")}
              </p>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t("opportunities")}</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estatisticasGerais?.oportunidades_detectadas || 0}</div>
              <p className="text-xs text-muted-foreground">
                {t("identified")}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Insights Principais */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              {t("market_insights")}
            </CardTitle>
            <CardDescription>{t("auto_detected_insights_opportunities")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(insightsMercado || []).map((insight: InsightMercado) => (
                <div key={insight.id} className="p-4 border rounded-lg transition-all duration-200 hover:shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <Badge 
                      variant={insight.urgencia === 'alta' ? 'destructive' : 
                               insight.urgencia === 'media' ? 'default' : 'secondary'}
                    >
                      {insight.urgencia === 'alta' ? t("urgent") : 
                       insight.urgencia === 'media' ? t("important") : t("informative")}
                    </Badge>
                    <Badge variant="outline">{t(insight.tipo)}</Badge>
                  </div>
                  <h4 className="font-semibold mb-1">{insight.titulo}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{insight.descricao}</p>
                  <p className="text-xs font-medium text-success">{insight.impacto}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Filtros */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="text-lg">{t("filters_sorting")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Select value={filtroTendencia} onValueChange={setFiltroTendencia}>
                <SelectTrigger className="w-full sm:w-48 transition-all duration-200 hover:border-primary">
                  <SelectValue placeholder={t("filter_by_trend")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">{t("all_trends")}</SelectItem>
                  <SelectItem value="muito_alta">{t("very_high")}</SelectItem>
                  <SelectItem value="alta">{t("high")}</SelectItem>
                  <SelectItem value="media">{t("medium")}</SelectItem>
                  <SelectItem value="baixa">{t("low")}</SelectItem>
                </SelectContent>
              </Select>

              <Select value={ordenacao} onValueChange={setOrdenacao}>
                <SelectTrigger className="w-full sm:w-48 transition-all duration-200 hover:border-primary">
                  <SelectValue placeholder={t("sort_by")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="demanda">{t("demand")}</SelectItem>
                  <SelectItem value="preco">{t("average_price")}</SelectItem>
                  <SelectItem value="variacao">{t("variation_percentage")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mapa Visual Simulado */}
      <Card className="transition-all duration-200 hover:scale-[1.005]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            {t("geographical_visualization_map")}
          </CardTitle>
          <CardDescription>{t("demand_heat_map_by_region")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-muted rounded-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-success/20">
              {/* Simulação de pontos no mapa */}
              {regioesFiltradas.map((regiao, index) => (
                <div
                  key={regiao.id}
                  className={`absolute w-4 h-4 rounded-full ${
                    regiao.demanda > 90 ? 'bg-success' :
                    regiao.demanda > 80 ? 'bg-warning' :
                    regiao.demanda > 70 ? 'bg-primary' : 'bg-muted-foreground'
                  } animate-pulse`}
                  style={{
                    left: `${20 + (index * 15)}%`,
                    top: `${30 + (index * 10)}%`,
                  }}
                  title={`${regiao.bairro}: ${regiao.demanda}%`}
                />
              ))}
            </div>
            <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3">
              <h4 className="font-semibold mb-2">{t("legend")}</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span>90%+ ({t("very_high")})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <span>80-89% ({t("high")})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span>70-79% ({t("medium")})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-muted-foreground rounded-full"></div>
                  <span>&lt;70% ({t("low")})</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista Detalhada por Região */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {regioesFiltradas.map((regiao: RegiaoDemanda) => (
          <Card key={regiao.id} className="hover:shadow-lg transition-shadow transition-all duration-200 hover:scale-[1.01]">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  {regiao.bairro}
                </CardTitle>
                <Badge className={getTendenciaColor(regiao.tendencia)}>
                  {getTendenciaIcon(regiao.tendencia)}
                  {t(regiao.tendencia)}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Métricas Principais */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t("demand_index")}</p>
                  <div className="flex items-center gap-2">
                    <div className="text-2xl font-bold text-primary">{regiao.demanda}%</div>
                    <div className="text-sm text-success">+{regiao.variacao}%</div>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t("average_price_label")}</p>
                  <div className="text-xl font-semibold">{formatarPreco(regiao.preco_medio, 'venda')}</div>
                </div>
              </div>

              {/* Estatísticas Detalhadas */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">{t("properties_label")}</span>
                  <span className="ml-2 font-medium">{regiao.imoveis_disponiveis}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{t("searches_label")}</span>
                  <span className="ml-2 font-medium">{regiao.procuras}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{t("average_time")}</span>
                  <span className="ml-2 font-medium">{regiao.tempo_busca} {t("days")}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{t("average_income")}</span>
                  <span className="ml-2 font-medium">{formatarPreco(regiao.renda_media, 'aluguel')}</span>
                </div>
              </div>

              {/* Perfil do Cliente */}
              <div className="space-y-2 pt-2 border-t">
                <h4 className="font-semibold text-sm">{t("demand_profile")}</h4>
                <div className="space-y-1 text-sm">
                  <div>
                    <span className="text-muted-foreground">{t("public")}:</span>
                    <span className="ml-2">{regiao.perfil}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">{t("preference")}:</span>
                    <span className="ml-2">{regiao.tipo_preferido}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">{t("age_group")}:</span>
                    <span className="ml-2">{regiao.faixa_etaria}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button size="sm" className="flex-1">{t("detailed_analysis")}</Button>
                <Button variant="outline" size="sm">
                  <Target className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {regioesFiltradas.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">{t("no_regions_found")}</h3>
            <p className="text-muted-foreground">
              {t("adjust_trend_filters")}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}