import { MetricCard } from "@/components/dashboard/MetricCard";
import { FunnelChart } from "@/components/dashboard/FunnelChart";
import { AreaChart } from "@/components/dashboard/AreaChart";
import { DataTable } from "@/components/dashboard/DataTable";
import { RankingCard } from "@/components/dashboard/RankingCard";
import { AlertCard } from "@/components/dashboard/AlertCard";
import {
  Users,
  Target,
  TrendingUp,
  DollarSign,
  Calendar,
  Building,
  MapPin,
  Phone,
  Eye,
  Loader2,
  Building2 as BuildingIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDashboardExecutiveMetrics } from "@/hooks/use-dashboard-executive-metrics";
import { useFunilConversaoMetricas } from "@/hooks/use-funil-conversao_metricas";
import { useDashboardTimeSeriesData } from "@/hooks/use-dashboard-time-series-data";
import { useRegioesDemanda } from "@/hooks/use-regioes-demanda";
import { useDashboardCanalPerformance } from "@/hooks/use-dashboard-canal-performance";
import { useClientes } from "@/hooks/use-clientes";
import { useDashboardSummaryStats } from "@/hooks/use-dashboard-summary-stats";
import { useMemo } from "react";
import { useTranslation } from "react-i18next"; // Importar useTranslation

export default function Dashboard() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const { data: executiveMetricsData, isLoading: isLoadingExecutiveMetrics, isError: isErrorExecutiveMetrics, error: errorExecutiveMetrics } = useDashboardExecutiveMetrics();
  const { data: funnelMetricsData, isLoading: isLoadingFunnelMetrics, isError: isErrorFunnelMetrics, error: errorFunnelMetrics } = useFunilConversaoMetricas();
  const { data: timeSeriesData, isLoading: isLoadingTimeSeries, isError: isErrorTimeSeries, error: errorTimeSeries } = useDashboardTimeSeriesData();
  const { data: regioesDemanda, isLoading: isLoadingRegioesDemanda, isError: isErrorRegioesDemanda, error: errorRegioesDemanda } = useRegioesDemanda();
  const { data: canalPerformanceData, isLoading: isLoadingCanalPerformance, isError: isErrorCanalPerformance, error: errorCanalPerformance } = useDashboardCanalPerformance();
  const { data: clientesData, isLoading: isLoadingClientes, isError: isErrorClientes, error: errorClientes } = useClientes();
  const { data: summaryStatsData, isLoading: isLoadingSummaryStats, isError: isErrorSummaryStats, error: errorSummaryStats } = useDashboardSummaryStats();

  const allLoading = isLoadingExecutiveMetrics || isLoadingFunnelMetrics || isLoadingTimeSeries || isLoadingRegioesDemanda || isLoadingCanalPerformance || isLoadingClientes || isLoadingSummaryStats;
  const anyError = isErrorExecutiveMetrics || isErrorFunnelMetrics || isErrorTimeSeries || isErrorRegioesDemanda || isErrorCanalPerformance || isErrorClientes || isErrorSummaryStats;
  const errorMessage = errorExecutiveMetrics?.message || errorFunnelMetrics?.message || errorTimeSeries?.message || errorRegioesDemanda?.message || errorCanalPerformance?.message || errorClientes?.message || errorSummaryStats?.message || t("unexpected_error_loading_dashboard");

  // Mapear executiveMetricsData para o formato esperado pelo MetricCard
  const mappedExecutiveMetrics = useMemo(() => {
    if (!executiveMetricsData) return [];
    const iconMap: { [key: string]: React.ReactNode } = {
      Users: <Users className="h-4 w-4" />,
      Target: <Target className="h-4 w-4" />,
      TrendingUp: <TrendingUp className="h-4 w-4" />,
      DollarSign: <DollarSign className="h-4 w-4" />,
      Calendar: <Calendar className="h-4 w-4" />,
      Phone: <Phone className="h-4 w-4" />,
    };
    return executiveMetricsData.map(metric => ({
      title: metric.metric_name,
      value: metric.value,
      description: metric.description,
      trend: metric.trend as 'up' | 'down' | 'neutral',
      trendValue: metric.trend_value,
      variant: metric.variant as 'success' | 'warning' | 'danger' | 'default',
      icon: iconMap[metric.icon_name || ''] || null,
    }));
  }, [executiveMetricsData]);

  // Mapear funnelMetricsData para o formato esperado pelo FunnelChart
  const mappedFunnelData = useMemo(() => {
    if (!funnelMetricsData) return [];
    return funnelMetricsData.map(metric => ({
      stage: metric.stage,
      count: metric.total,
      percentage: metric.conversion_rate,
      color: metric.color,
    }));
  }, [funnelMetricsData]);

  // Mapear regioesDemanda para o formato esperado pelo RankingCard (Bairros que Mais Crescem)
  const mappedBairroRanking = useMemo(() => {
    if (!regioesDemanda) return [];
    return regioesDemanda.slice(0, 5).map(regiao => ({
      name: regiao.bairro,
      value: regiao.demanda,
      change: regiao.variacao,
      subtitle: regiao.perfil,
    }));
  }, [regioesDemanda]);

  // Mapear canalPerformanceData para o formato esperado pelo RankingCard (Performance por Canal)
  const mappedCanalPerformance = useMemo(() => {
    if (!canalPerformanceData) return [];
    return canalPerformanceData.slice(0, 5).map(canal => ({
      name: canal.name,
      value: canal.value,
      change: canal.change,
      subtitle: canal.subtitle,
    }));
  }, [canalPerformanceData]);

  // Mapear clientesData para o formato esperado pelo DataTable (Leads Recentes)
  const mappedLeadsRecentes = useMemo(() => {
    if (!clientesData) return [];
    return clientesData.slice(0, 5).map(cliente => ({
      nome: cliente.nome,
      origem: cliente.origem,
      bairro: cliente.bairro,
      valor: cliente.orcamento_max,
      status: cliente.status,
      sla: "N/A",
    }));
  }, [clientesData]);

  // Mapear summaryStatsData para o formato esperado pelo MetricCard (Footer Stats)
  const mappedSummaryStats = useMemo(() => {
    if (!summaryStatsData) return [];
    const iconMap: { [key: string]: React.ReactNode } = {
      Building: <Building className="h-4 w-4" />,
      Target: <Target className="h-4 w-4" />,
      MapPin: <MapPin className="h-4 w-4" />,
      Eye: <Eye className="h-4 w-4" />,
    };
    return summaryStatsData.map(stat => ({
      title: stat.title,
      value: stat.value,
      description: stat.description,
      trend: stat.trend as 'up' | 'down' | 'neutral',
      trendValue: stat.trend_value,
      variant: stat.variant as 'success' | 'warning' | 'danger' | 'default',
      icon: iconMap[stat.icon_name || ''] || null,
    }));
  }, [summaryStatsData]);

  const tableColumns = [
    { key: "nome", header: t("lead"), type: "text" as const },
    { key: "origem", header: t("origin"), type: "text" as const },
    { key: "bairro", header: t("neighborhood"), type: "text" as const },
    { key: "valor", header: t("budget"), type: "currency" as const },
    { key: "status", header: t("status"), type: "badge" as const },
    { key: "sla", header: t("sla"), type: "text" as const },
  ];

  if (allLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_dashboard_data")}</p>
      </div>
    );
  }

  if (anyError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <BuildingIcon className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("error_loading_dashboard")}</h2>
        <p className="text-muted-foreground mb-4">{errorMessage}</p>
        <Button onClick={() => window.location.reload()}>{t("try_again")}</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {t("dashboard")}
          </h1>
          <p className="text-muted-foreground">
            {t("executive_overview")}
          </p>
        </div>

        {/* Executive Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {mappedExecutiveMetrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        {/* Main Charts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FunnelChart
              title={t("conversion_funnel")}
              data={mappedFunnelData}
            />
          </div>
          <AlertCard title={t("operational_alerts")} />
        </div>

        {/* Time Series and Rankings */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AreaChart
              title={t("leads_qualification_last_6_months")}
              data={timeSeriesData || []}
              color="#3b82f6"
              secondaryColor="#10b981"
              valueKey="value"
              secondaryKey="secondary_value"
              dateKey="date_label"
            />
          </div>
          <RankingCard
            title={t("fastest_growing_neighborhoods")}
            items={mappedBairroRanking}
            valueType="number"
            icon="map"
          />
        </div>

        {/* Performance and Data Tables */}
        <div className="grid gap-6 lg:grid-cols-2">
          <RankingCard
            title={t("performance_by_channel")}
            items={mappedCanalPerformance}
            valueType="percentage"
            icon="trend"
          />
          <DataTable
            title={t("recent_leads")}
            columns={tableColumns}
            data={mappedLeadsRecentes}
            maxRows={5}
          />
        </div>

        {/* Footer Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          {mappedSummaryStats.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>
      </div>
    </div>
  );
}