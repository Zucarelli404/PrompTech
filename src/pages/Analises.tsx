import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  Building2, 
  DollarSign, 
  Calendar,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  Loader2
} from "lucide-react";
import { AreaChart } from "@/components/dashboard/AreaChart";
import { FunnelChart } from "@/components/dashboard/FunnelChart";
import { useFunilConversaoMetricas } from "@/hooks/use-funil-conversao_metricas";
import { useSegmentos } from "@/hooks/use-segmentos";
import { usePerformanceImovelTipo } from "@/hooks/use-performance_imovel_tipo";
import { useAnalisesTimeSeriesData } from "@/hooks/use-analises-time-series-data";
import { useAnalisesTendenciasMercado } from "@/hooks/use-analises-tendencias-mercado";
import { useAnalisesSummaryMetrics } from "@/hooks/use-analises-summary-metrics";
import { useMemo } from "react";
import { useTranslation } from "react-i18next"; // Importar useTranslation

const Analises = () => {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const { data: conversionMetricsData, isLoading: isLoadingConversion, isError: isErrorConversion, error: errorConversion } = useFunilConversaoMetricas();
  const { data: segmentosData, isLoading: isLoadingSegmentos, isError: isErrorSegmentos, error: errorSegmentos } = useSegmentos();
  const { data: propertyPerformanceData, isLoading: isLoadingProperty, isError: isErrorProperty, error: errorProperty } = usePerformanceImovelTipo();
  const { data: analisesTimeSeriesData, isLoading: isLoadingAnalisesTimeSeries, isError: isErrorAnalisesTimeSeries, error: errorAnalisesTimeSeries } = useAnalisesTimeSeriesData();
  const { data: analisesTendenciasMercado, isLoading: isLoadingAnalisesTendencias, isError: isErrorAnalisesTendencias, error: errorAnalisesTendencias } = useAnalisesTendenciasMercado();
  const { data: analisesSummaryMetrics, isLoading: isLoadingAnalisesSummary, isError: isErrorAnalisesSummary, error: errorAnalisesSummary } = useAnalisesSummaryMetrics();


  const allLoading = isLoadingConversion || isLoadingSegmentos || isLoadingProperty || isLoadingAnalisesTimeSeries || isLoadingAnalisesTendencias || isLoadingAnalisesSummary;
  const anyError = isErrorConversion || isErrorSegmentos || isErrorProperty || isErrorAnalisesTimeSeries || isErrorAnalisesTendencias || isErrorAnalisesSummary;
  const errorMessage = errorConversion?.message || errorSegmentos?.message || errorProperty?.message || errorAnalisesTimeSeries?.message || errorAnalisesTendencias?.message || errorAnalisesSummary?.message || t("unexpected_error_occurred");

  // Prepare data for FunnelChart
  const funnelChartData = useMemo(() => {
    return (conversionMetricsData || []).map(metric => ({
      stage: metric.stage,
      count: metric.total,
      percentage: metric.conversion_rate,
      color: metric.color,
    }));
  }, [conversionMetricsData]);

  // Calculate total leads for segment analysis percentage
  const totalLeadsSegmented = useMemo(() => {
    return (segmentosData || []).reduce((acc, s) => acc + (s.leads_count || 0), 0);
  }, [segmentosData]);

  // Prepare data for Segment Analysis
  const segmentAnalysis = useMemo(() => {
    return (segmentosData || []).map(segment => ({
      segment: segment.nome,
      percentage: totalLeadsSegmented > 0 ? parseFloat(((segment.leads_count || 0) / totalLeadsSegmented * 100).toFixed(1)) : 0,
      growth: segment.crescimento || 0,
      trend: (segment.crescimento || 0) > 0 ? "up" : (segment.crescimento || 0) < 0 ? "down" : "neutral",
    }));
  }, [segmentosData, totalLeadsSegmented]);

  const mappedAnalisesSummaryMetrics = useMemo(() => {
    if (!analisesSummaryMetrics) return [];
    const iconMap: { [key: string]: React.ReactNode } = {
      TrendingUp: <TrendingUp className="h-4 w-4" />,
      DollarSign: <DollarSign className="h-4 w-4" />,
      Calendar: <Calendar className="h-4 w-4" />,
    };
    return analisesSummaryMetrics.map(metric => ({
      title: metric.title,
      value: metric.value,
      description: metric.description,
      trend: metric.trend as 'up' | 'down' | 'neutral',
      trendValue: metric.trend_value,
      icon: iconMap[metric.icon_name || ''] || null,
    }));
  }, [analisesSummaryMetrics]);

  if (allLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_analytics")}</p>
      </div>
    );
  }

  if (anyError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("error_loading_analytics")}</h2>
        <p className="text-muted-foreground mb-4">{errorMessage}</p>
        <Button onClick={() => window.location.reload()}>{t("try_again")}</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{t("advanced_analytics")}</h1>
          <p className="text-muted-foreground mt-2">
            {t("detailed_insights_market_trends")}
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          {t("export_data_button")}
        </Button>
      </div>

      <Tabs defaultValue="conversion" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="conversion" className="flex items-center gap-2 transition-colors hover:text-primary">
            <BarChart3 className="h-4 w-4" />
            {t("conversion_tab")}
          </TabsTrigger>
          <TabsTrigger value="segments" className="flex items-center gap-2 transition-colors hover:text-primary">
            <PieChart className="h-4 w-4" />
            {t("segments_tab")}
          </TabsTrigger>
          <TabsTrigger value="properties" className="flex items-center gap-2 transition-colors hover:text-primary">
            <Building2 className="h-4 w-4" />
            {t("properties_tab")}
          </TabsTrigger>
          <TabsTrigger value="trends" className="flex items-center gap-2 transition-colors hover:text-primary">
            <LineChart className="h-4 w-4" />
            {t("trends_tab")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="conversion" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader>
                <CardTitle>{t("conversion_funnel_title")}</CardTitle>
                <CardDescription>
                  {t("detailed_sales_process_analysis")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FunnelChart 
                  title={t("conversion_funnel_title")}
                  data={funnelChartData}
                />
              </CardContent>
            </Card>

            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader>
                <CardTitle>{t("conversion_metrics")}</CardTitle>
                <CardDescription>
                  {t("conversion_rates_by_funnel_stage")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {(conversionMetricsData || []).map((metric) => (
                  <div key={metric.id} className="flex items-center justify-between transition-all duration-200 hover:bg-muted/50 p-2 rounded-md">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: metric.color }} />
                      <span className="font-medium">{metric.stage}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{metric.total.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">
                        {metric.conversion_rate}%
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="segments" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader>
                <CardTitle>{t("segment_analysis")}</CardTitle>
                <CardDescription>
                  {t("distribution_performance_by_client_segment")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {segmentAnalysis.map((segment) => (
                  <div key={segment.segment} className="space-y-2 transition-all duration-200 hover:bg-muted/50 p-2 rounded-md">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{segment.segment}</span>
                      <div className="flex items-center gap-2">
                        {segment.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500" />
                        )}
                        <span className={`text-sm ${
                          segment.trend === "up" ? "text-green-500" : "text-red-500"
                        }`}>
                          {segment.growth > 0 ? "+" : ""}{segment.growth}%
                        </span>
                      </div>
                    </div>
                    <Progress value={segment.percentage} className="h-2" />
                    <div className="text-sm text-muted-foreground">
                      {segment.percentage}% {t("of_total_leads")}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader>
                <CardTitle>{t("segment_growth")}</CardTitle>
                <CardDescription>
                  {t("monthly_evolution_different_segments")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AreaChart 
                  title={t("segment_growth")}
                  data={analisesTimeSeriesData || []}
                  color="#3b82f6"
                  secondaryColor="#10b981"
                  valueKey="value"
                  secondaryKey="secondary_value"
                  dateKey="date_label"
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="properties" className="space-y-6">
          <div className="grid gap-6">
            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader>
                <CardTitle>{t("property_type_performance")}</CardTitle>
                <CardDescription>
                  {t("sales_average_prices_by_category")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {(propertyPerformanceData || []).map((property) => (
                    <div key={property.id} className="grid grid-cols-4 gap-4 items-center transition-all duration-200 hover:bg-muted/50 p-2 rounded-md">
                      <div className="font-medium">{property.type}</div>
                      <div className="text-center">
                        <div className="font-bold">{property.sales}</div>
                        <div className="text-sm text-muted-foreground">{t("sales")}</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold">R$ {property.avg_price.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</div>
                        <div className="text-sm text-muted-foreground">{t("average_price_short")}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={property.performance_score} className="flex-1" />
                        <span className="text-sm">{property.performance_score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            {mappedAnalisesSummaryMetrics.map((metric, index) => (
              <Card key={index} className="transition-all duration-200 hover:scale-[1.01]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {metric.title}
                  </CardTitle>
                  {metric.icon}
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {metric.trendValue}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader>
              <CardTitle>{t("market_trends")}</CardTitle>
              <CardDescription>
                {t("main_insights_identified_trends")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {(analisesTendenciasMercado || []).map((tendencia) => (
                  <div key={tendencia.id} className="flex items-start gap-3 p-2 rounded-md transition-all duration-200 hover:bg-muted/50">
                    <Badge variant="secondary">{t(tendencia.type)}</Badge>
                    <div>
                      <div className="font-medium">{tendencia.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {tendencia.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analises;