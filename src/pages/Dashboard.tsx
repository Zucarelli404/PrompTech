import { MetricCard } from "@/components/dashboard/MetricCard";
import { FunnelChart } from "@/components/dashboard/FunnelChart";
import { AreaChart } from "@/components/dashboard/AreaChart";
import { DataTable } from "@/components/dashboard/DataTable";
import { RankingCard } from "@/components/dashboard/RankingCard";
import { AlertCard } from "@/components/dashboard/AlertCard"; // Importado AlertCard
import { 
  Users, 
  Target, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Building,
  MapPin,
  Phone,
  Eye
} from "lucide-react";

export default function Dashboard() {
  // Mock data for demonstration
  const executiveMetrics = [
    {
      title: "Total de Leads",
      value: "2,847",
      description: "vs mês anterior",
      trend: "up" as const,
      trendValue: "+12.3%",
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: "Taxa de Qualificação",
      value: "68.5%",
      description: "leads qualificados",
      trend: "up" as const,
      trendValue: "+4.2%",
      variant: "success" as const,
      icon: <Target className="h-4 w-4" />,
    },
    {
      title: "Win Rate",
      value: "23.8%",
      description: "conversão final",
      trend: "down" as const,
      trendValue: "-2.1%",
      variant: "warning" as const,
      icon: <TrendingUp className="h-4 w-4" />,
    },
    {
      title: "Ticket Médio",
      value: "R$ 485.300",
      description: "preço mediano",
      trend: "up" as const,
      trendValue: "+8.7%",
      icon: <DollarSign className="h-4 w-4" />,
    },
    {
      title: "Ciclo de Venda",
      value: "42 dias",
      description: "tempo médio",
      trend: "down" as const,
      trendValue: "-5 dias",
      variant: "success" as const,
      icon: <Calendar className="h-4 w-4" />,
    },
    {
      title: "SLA < 2h",
      value: "87.2%",
      description: "primeiro contato",
      trend: "neutral" as const,
      icon: <Phone className="h-4 w-4" />,
    },
  ];

  const funnelData = [
    { stage: "Leads Novos", count: 2847, percentage: 100, color: "#3b82f6" },
    { stage: "Qualificados", count: 1950, percentage: 68.5, color: "#10b981" },
    { stage: "Viáveis", count: 1463, percentage: 51.4, color: "#f59e0b" },
    { stage: "Visitas Agendadas", count: 876, percentage: 30.8, color: "#8b5cf6" },
    { stage: "Visitas Realizadas", count: 701, percentage: 24.6, color: "#ef4444" },
    { stage: "Propostas Enviadas", count: 428, percentage: 15.0, color: "#06b6d4" },
    { stage: "Negócios Fechados", count: 178, percentage: 6.3, color: "#84cc16" },
  ];

  const timeSeriesData = [
    { date: "Jan", value: 2150, secondary: 1290 },
    { date: "Fev", value: 2380, secondary: 1425 },
    { date: "Mar", value: 2650, secondary: 1587 },
    { date: "Abr", value: 2420, secondary: 1510 },
    { date: "Mai", value: 2890, secondary: 1823 },
    { date: "Jun", value: 2847, secondary: 1950 },
  ];

  const bairroRanking = [
    { name: "Bela Vista", value: 156, change: 23.5, subtitle: "Centro" },
    { name: "Vila Olímpia", value: 142, change: 18.2, subtitle: "Zona Sul" },
    { name: "Pinheiros", value: 128, change: 15.7, subtitle: "Zona Oeste" },
    { name: "Moema", value: 115, change: 12.3, subtitle: "Zona Sul" },
    { name: "Jardins", value: 98, change: 8.9, subtitle: "Centro" },
  ];

  const canalPerformance = [
    { name: "Meta Ads", value: 145.30, change: 12.5, subtitle: "R$ 89 CPL" },
    { name: "Google Ads", value: 127.80, change: 8.7, subtitle: "R$ 112 CPL" },
    { name: "Instagram", value: 98.20, change: -3.2, subtitle: "R$ 67 CPL" },
    { name: "Indicações", value: 234.50, change: 45.8, subtitle: "R$ 0 CPL" },
    { name: "Site Orgânico", value: 87.60, change: 6.1, subtitle: "SEO" },
  ];

  const leadsRecentes = [
    {
      nome: "Maria Silva",
      origem: "Meta Ads",
      bairro: "Vila Olímpia", 
      valor: 750000,
      status: "Qualificado",
      sla: "1h 23m",
    },
    {
      nome: "João Santos", 
      origem: "Indicação",
      bairro: "Pinheiros",
      valor: 650000,
      status: "Visita Agendada",
      sla: "45m",
    },
    {
      nome: "Ana Costa",
      origem: "Google Ads", 
      bairro: "Moema",
      valor: 850000,
      status: "Proposta Enviada",
      sla: "2h 15m",
    },
    {
      nome: "Pedro Lima",
      origem: "Site",
      bairro: "Jardins", 
      valor: 1200000,
      status: "Negociação", 
      sla: "30m",
    },
    {
      nome: "Carla Mendes",
      origem: "Instagram",
      bairro: "Bela Vista",
      valor: 450000,
      status: "Novo",
      sla: "12m",
    },
  ];

  const tableColumns = [
    { key: "nome", header: "Lead", type: "text" as const },
    { key: "origem", header: "Origem", type: "text" as const },
    { key: "bairro", header: "Bairro", type: "text" as const },
    { key: "valor", header: "Orçamento", type: "currency" as const },
    { key: "status", header: "Status", type: "badge" as const },
    { key: "sla", header: "SLA", type: "text" as const },
  ];

  // Removido o mock de alertas, pois agora será buscado via hook no AlertCard
  // const alertas = [
  //   {
  //     id: "1",
  //     title: "SLA em risco na Zona Sul",
  //     description: "Taxa de primeiro contato caiu para 72% nas últimas 24h",
  //     type: "warning" as const,
  //     timestamp: "há 2 horas",
  //     priority: "high" as const,
  //   },
  //   {
  //     id: "2",
  //     title: "Crescimento acelerado - Vila Olímpia",
  //     description: "Aumento de 58% nos leads viáveis nos últimos 7 dias",
  //     type: "success" as const,
  //     timestamp: "há 4 horas",
  //     priority: "medium" as const,
  //   },
  //   {
  //     id: "3",
  //     title: "Meta de CPL ultrapassada",
  //     description: "Campanha Google Ads: R$ 156 vs meta R$ 120",
  //     type: "danger" as const,
  //     timestamp: "há 6 horas",
  //     priority: "high" as const,
  //   },
  // ];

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
          {executiveMetrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        {/* Main Charts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FunnelChart 
              title="Funil de Conversão - Junho 2024" 
              data={funnelData} 
            />
          </div>
          <AlertCard title="Alertas Operacionais" /> {/* Removida a prop alerts */}
        </div>

        {/* Time Series and Rankings */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AreaChart 
              title="Leads & Qualificação - Últimos 6 Meses"
              data={timeSeriesData}
              color="#3b82f6"
              secondaryColor="#10b981"
              valueKey="value" 
              secondaryKey="secondary"
            />
          </div>
          <RankingCard 
            title="Bairros que Mais Crescem"
            items={bairroRanking}
            valueType="number"
            icon="map"
          />
        </div>

        {/* Performance and Data Tables */}
        <div className="grid gap-6 lg:grid-cols-2">
          <RankingCard 
            title="Performance por Canal"
            items={canalPerformance}
            valueType="percentage"
            icon="trend"
          />
          <DataTable
            title="Leads Recentes"
            columns={tableColumns}
            data={leadsRecentes}
            maxRows={5}
          />
        </div>

        {/* Footer Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard
            title="Listings Ativos"
            value="1,234"
            icon={<Building className="h-4 w-4" />}
            description="imóveis disponíveis"
          />
          <MetricCard
            title="Match Rate"
            value="78.5%"
            icon={<Target className="h-4 w-4" />}
            description="afinidade lead-listing"
            variant="success"
          />
          <MetricCard
            title="Regiões Ativas"
            value="47"
            icon={<MapPin className="h-4 w-4" />}
            description="bairros atendidos"
          />
          <MetricCard
            title="Visualizações"
            value="23.5K"
            icon={<Eye className="h-4 w-4" />}
            description="páginas de imóveis"
            trend="up"
            trendValue="+15.2%"
          />
        </div>
      </div>
    </div>
  );
}