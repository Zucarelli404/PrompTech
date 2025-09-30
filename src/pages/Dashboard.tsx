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
  Building2 as BuildingIcon, // Renomeado para evitar conflito com o componente Building2
} from "lucide-react";
import { Button } from "@/components/ui/button"; // Importar Button para o estado de erro
import { useDashboardExecutiveMetrics } from "@/hooks/use-dashboard-executive-metrics";
import { useFunilConversaoMetricas } from "@/hooks/use-funil-conversao_metricas";
import { useDashboardTimeSeriesData } from "@/hooks/use-dashboard-time-series-data";
import { useRegioesDemanda } from "@/hooks/use-regioes-demanda"; // Para Bairros que Mais Crescem
import { useDashboardCanalPerformance } from "@/hooks/use-dashboard-canal-performance";
import { useClientes } from "@/hooks/use-clientes"; // Para Leads Recentes
import { useDashboardSummaryStats } from "@/hooks/use-dashboard-summary-stats";
import { useMemo } from "react"; // Importar useMemo para otimização

export default function Dashboard() {
  const { data: executiveMetricsData, isLoading: isLoadingExecutiveMetrics, isError: isErrorExecutiveMetrics, error: errorExecutiveMetrics } = useDashboardExecutiveMetrics();
  const { data: funnelMetricsData, isLoading: isLoadingFunnelMetrics, isError: isErrorFunnelMetrics, error: errorFunnelMetrics } = useFunilConversaoMetricas();
  const { data: timeSeriesData, isLoading: isLoadingTimeSeries, isError: isErrorTimeSeries, error: errorTimeSeries } = useDashboardTimeSeriesData();
  const { data: regioesDemanda, isLoading: isLoadingRegioesDemanda, isError: isErrorRegioesDemanda, error: errorRegioesDemanda } = useRegioesDemanda();
  const { data: canalPerformanceData, isLoading: isLoadingCanalPerformance, isError: isErrorCanalPerformance, error: errorCanalPerformance } = useDashboardCanalPerformance();
  const { data: clientesData, isLoading: isLoadingClientes, isError: isErrorClientes, error: errorClientes } = useClientes();
  const { data: summaryStatsData, isLoading: isLoadingSummaryStats, isError: isErrorSummaryStats, error: errorSummaryStats } = useDashboardSummaryStats();

  const allLoading = isLoadingExecutiveMetrics || isLoadingFunnelMetrics || isLoadingTimeSeries || isLoadingRegioesDemanda || isLoadingCanalPerformance || isLoadingClientes || isLoadingSummaryStats;
  const anyError = isErrorExecutiveMetrics || isErrorFunnelMetrics || isErrorTimeSeries || isErrorRegioesDemanda || isErrorCanalPerformance || isErrorClientes || isErrorSummaryStats;
  const errorMessage = errorExecutiveMetrics?.message || errorFunnelMetrics?.message || errorTimeSeries?.message || errorRegioesDemanda?.message || errorCanalPerformance?.message || errorClientes?.message || errorSummaryStats?.message || "Ocorreu um erro inesperado ao carregar o dashboard.";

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
      value: regiao.demanda, // Usando demanda como valor principal
      change: regiao.variacao, // Usando variação como mudança percentual
      subtitle: regiao.perfil, // Usando perfil como subtítulo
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
      valor: cliente.orcamento_max, // Usando orçamento máximo como valor
      status: cliente.status,
      sla: "N/A", // SLA não está no tipo Cliente, manter como N/A ou mockar se necessário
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
    { key: "nome", header: "Lead", type: "text" as const },
    { key: "origem", header: "Origem", type: "text" as const },
    { key: "bairro", header: "Bairro", type: "text" as const },
    { key: "valor", header: "Orçamento", type: "currency" as const },
    { key: "status", header: "Status", type: "badge" as const },
    { key: "sla", header: "SLA", type: "text" as const },
  ];

  if (allLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Carregando dados do dashboard...</p>
      </div>
    );
  }

  if (anyError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <BuildingIcon className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">Erro ao carregar dashboard</h2>
        <p className="text-muted-foreground mb-4">{errorMessage}</p>
        <Button onClick={() => window.location.reload()}>Tentar novamente</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Dashboard Imobiliário
          </h1>
          <p className="text-muted-foreground">
            Visão executiva completa - Junho 2024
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
              title="Funil de Conversão - Junho 2024"
              data={mappedFunnelData}
            />
          </div>
          <AlertCard title="Alertas Operacionais" />
        </div>

        {/* Time Series and Rankings */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AreaChart
              title="Leads & Qualificação - Últimos 6 Meses"
              data={timeSeriesData || []}
              color="#3b82f6"
              secondaryColor="#10b981"
              valueKey="value"
              secondaryKey="secondary_value"
              dateKey="date_label" // Passando a nova propriedade dateKey
            />
          </div>
          <RankingCard
            title="Bairros que Mais Crescem"
            items={mappedBairroRanking}
            valueType="number"
            icon="map"
          />
        </div>

        {/* Performance and Data Tables */}
        <div className="grid gap-6 lg:grid-cols-2">
          <RankingCard
            title="Performance por Canal"
            items={mappedCanalPerformance}
            valueType="percentage"
            icon="trend"
          />
          <DataTable
            title="Leads Recentes"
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