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
import { cn } from "@/lib/utils"; // Importando cn para combinar classes
import { useSegmentos } from "@/hooks/use-segmentos"; // Importando o hook useSegmentos
import { Segmento } from "@/types/segmento"; // Importando o tipo Segmento

export default function Segmentacao() {
  const [segmentoAtivo, setSegmentoAtivo] = useState("todos");

  const { data: segmentos, isLoading, isError, error } = useSegmentos();

  // Usar um array vazio como fallback para 'segmentos' para cálculos seguros
  const safeSegmentos = segmentos || [];

  const metricas = [
    {
      title: "Total de Segmentos",
      value: isLoading ? "..." : (safeSegmentos.length || 0).toString(),
      description: "ativos no sistema",
      trend: "up" as const,
      trendValue: "+2", // Este valor pode ser dinâmico se houver dados históricos
      icon: <PieChart className="h-4 w-4" />,
    },
    {
      title: "Leads Segmentados",
      value: isLoading ? "..." : (safeSegmentos.reduce((acc, s) => acc + (s.leads_count || 0), 0) || 0).toLocaleString(),
      description: "dos 3,120 totais", // Total de leads pode vir de outra fonte
      trend: "up" as const,
      trendValue: "91.2%", // Este valor pode ser dinâmico
      variant: "success" as const,
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: "Conversão Média",
      value: isLoading ? "..." : `${(safeSegmentos.reduce((acc, s) => acc + (s.taxa_conversao || 0), 0) / (safeSegmentos.length || 1) || 0).toFixed(1)}%`,
      description: "entre segmentos",
      trend: "up" as const,
      trendValue: "+4.1%", // Este valor pode ser dinâmico
      icon: <Target className="h-4 w-4" />,
    },
    {
      title: "ROI Médio",
      value: isLoading ? "..." : `${(safeSegmentos.reduce((acc, s) => acc + (s.roi || 0), 0) / (safeSegmentos.length || 1) || 0).toFixed(0)}%`,
      description: "retorno por segmento",
      trend: "up" as const,
      trendValue: "+18.5%", // Este valor pode ser dinâmico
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
        <p className="ml-2 text-muted-foreground">Carregando segmentos...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center text-destructive">
        <PieChart className="h-12 w-12 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Erro ao carregar segmentos</h2>
        <p className="text-muted-foreground mb-4">{error?.message || "Ocorreu um erro inesperado."}</p>
        <Button onClick={() => window.location.reload()}>Tentar novamente</Button>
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
              Segmentação de Clientes
            </h1>
            <p className="text-muted-foreground">
              Análise e gestão de segmentos de leads por perfil comportamental
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Novo Segmento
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
              Critérios de Segmentação
            </CardTitle>
            <CardDescription>
              Pesos e configurações para classificação automática de leads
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
                        {criterio.ativo ? "Ativo" : "Inativo"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Peso: {criterio.peso}%</p>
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
            <CardTitle>Segmentos Ativos</CardTitle>
            <CardDescription>
              Performance detalhada por grupo de clientes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {safeSegmentos.map((segmento: Segmento) => (
                <div 
                  key={segmento.id}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer transition-all duration-200 hover:shadow-md",
                    segmentoAtivo === segmento.id && "bg-accent border-primary" // Destaca o segmento ativo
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
                      <p className="text-xs text-muted-foreground">Leads</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{segmento.taxa_conversao}%</p>
                      <p className="text-xs text-muted-foreground">Conversão</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">R$ {((segmento.ticket_medio || 0) / 1000).toFixed(0)}k</p>
                      <p className="text-xs text-muted-foreground">Ticket Médio</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-success">{segmento.roi}%</p>
                      <p className="text-xs text-muted-foreground">ROI</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-primary">+{segmento.crescimento}%</p>
                      <p className="text-xs text-muted-foreground">Crescimento</p>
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
                Insights do Período
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-lg bg-success/10 border border-success/20 transition-all duration-200 hover:shadow-md">
                <h4 className="font-medium text-success">Oportunidade Identificada</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Segmento "Investidores Iniciantes" com crescimento de 45% - considere aumentar investimento em marketing.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:scale-[1.005]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Ações Recomendadas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 hover:shadow-md">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Criar sub-segmento "Jovens Investidores"</p>
                  <p className="text-xs text-muted-foreground">Combinar perfis "Jovens" + "Investidores"</p>
                </div>
                <Button size="sm" variant="outline">Executar</Button>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 hover:shadow-md">
                <div className="w-2 h-2 rounded-full bg-warning" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Ajustar campanha "Famílias"</p>
                  <p className="text-xs text-muted-foreground">Focar em imóveis 3-4 quartos</p>
                </div>
                <Button size="sm" variant="outline">Executar</Button>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 hover:shadow-md">
                <div className="w-2 h-2 rounded-full bg-success" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Expandir segmento "Alto Padrão"</p>
                  <p className="text-xs text-muted-foreground">Ampliar critérios de qualificação</p>
                </div>
                <Button size="sm" variant="outline">Executar</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}