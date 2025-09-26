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
  MapPin,
  DollarSign,
  Calendar,
  ChevronRight
} from "lucide-react";

export default function Segmentacao() {
  const [segmentoAtivo, setSegmentoAtivo] = useState("todos");

  const metricas = [
    {
      title: "Total de Segmentos",
      value: "12",
      description: "ativos no sistema",
      trend: "up" as const,
      trendValue: "+2",
      icon: <PieChart className="h-4 w-4" />,
    },
    {
      title: "Leads Segmentados",
      value: "2,847",
      description: "dos 3,120 totais",
      trend: "up" as const,
      trendValue: "91.2%",
      variant: "success" as const,
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: "Conversão Média",
      value: "23.8%",
      description: "entre segmentos",
      trend: "up" as const,
      trendValue: "+4.1%",
      icon: <Target className="h-4 w-4" />,
    },
    {
      title: "ROI Médio",
      value: "340%",
      description: "retorno por segmento",
      trend: "up" as const,
      trendValue: "+18.5%",
      icon: <TrendingUp className="h-4 w-4" />,
    },
  ];

  const segmentos = [
    {
      id: "jovens-profissionais",
      nome: "Jovens Profissionais",
      descricao: "25-35 anos, renda 8-15k, primeiro imóvel",
      leads: 487,
      conversao: 28.5,
      ticketMedio: 450000,
      roi: 385,
      crescimento: 24.3,
      cor: "bg-primary",
    },
    {
      id: "familias-classe-media",
      nome: "Famílias Classe Média",
      descricao: "30-45 anos, renda 15-25k, casa/apartamento",
      leads: 623,
      conversao: 31.2,
      ticketMedio: 720000,
      roi: 420,
      crescimento: 18.7,
      cor: "bg-success",
    },
    {
      id: "investidores-iniciantes",
      nome: "Investidores Iniciantes",
      descricao: "28-50 anos, buscam rentabilidade",
      leads: 234,
      conversao: 19.8,
      ticketMedio: 380000,
      roi: 280,
      crescimento: 45.2,
      cor: "bg-warning",
    },
    {
      id: "empty-nesters",
      nome: "Empty Nesters",
      descricao: "50+ anos, filhos independentes, downsizing",
      leads: 189,
      conversao: 35.7,
      ticketMedio: 850000,
      roi: 495,
      crescimento: 12.1,
      cor: "bg-muted",
    },
    {
      id: "high-end",
      nome: "Alto Padrão",
      descricao: "35+ anos, renda 50k+, imóveis de luxo",
      leads: 156,
      conversao: 42.3,
      ticketMedio: 1500000,
      roi: 680,
      crescimento: 8.9,
      cor: "bg-accent",
    },
  ];

  const criteriosSegmentacao = [
    { nome: "Faixa Etária", peso: 25, ativo: true },
    { nome: "Renda Mensal", peso: 30, ativo: true },
    { nome: "Localização", peso: 20, ativo: true },
    { nome: "Tipo de Imóvel", peso: 15, ativo: true },
    { nome: "Finalidade", peso: 10, ativo: false },
  ];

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
              {segmentos.map((segmento) => (
                <div 
                  key={segmento.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer transition-all duration-200 hover:shadow-md"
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
                      <p className="text-sm font-medium">{segmento.leads}</p>
                      <p className="text-xs text-muted-foreground">Leads</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{segmento.conversao}%</p>
                      <p className="text-xs text-muted-foreground">Conversão</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">R$ {(segmento.ticketMedio / 1000).toFixed(0)}k</p>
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
              <div className="p-3 rounded-lg bg-warning/10 border border-warning/20 transition-all duration-200 hover:shadow-md">
                <h4 className="font-medium text-warning">Atenção Necessária</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Conversão do segmento "Investidores" está 8% abaixo da média - revisar abordagem de vendas.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 transition-all duration-200 hover:shadow-md">
                <h4 className="font-medium text-primary">Alta Performance</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  "Alto Padrão" mantém conversão de 42% - replicar estratégias para outros segmentos.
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