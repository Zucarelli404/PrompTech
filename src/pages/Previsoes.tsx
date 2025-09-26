import { useState } from "react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { AreaChart } from "@/components/dashboard/AreaChart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  Target, 
  Calendar,
  Brain,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Users
} from "lucide-react"; // Removido Building

export default function Previsoes() {
  const [periodoAtivo, setPeriodoAtivo] = useState("trimestre");

  const metricas = [
    {
      title: "Precisão do Modelo",
      value: "87.3%",
      description: "últimos 6 meses",
      trend: "up" as const,
      trendValue: "+2.1%",
      variant: "success" as const,
      icon: <Target className="h-4 w-4" />,
    },
    {
      title: "Previsão Q4",
      value: "R$ 18.5M",
      description: "receita estimada",
      trend: "up" as const,
      trendValue: "+12%",
      icon: <DollarSign className="h-4 w-4" />,
    },
    {
      title: "Leads Esperados",
      value: "3,240",
      description: "próximos 90 dias",
      trend: "up" as const,
      trendValue: "+8.5%",
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: "Confidence Score",
      value: "92%",
      description: "confiabilidade",
      trend: "up" as const,
      trendValue: "+3%",
      variant: "success" as const,
      icon: <Brain className="h-4 w-4" />,
    },
  ];

  const previsaoTrimestral = [
    { date: "Jul", value: 2950, secondary: 2847 },
    { date: "Ago", value: 3120, secondary: 0 },
    { date: "Set", value: 3340, secondary: 0 },
    { date: "Out", value: 3580, secondary: 0 },
    { date: "Nov", value: 3420, secondary: 0 },
    { date: "Dez", value: 3890, secondary: 0 },
  ];

  const modelos = [
    {
      nome: "LeadFlow AI",
      tipo: "Volume de Leads",
      precisao: 87.3,
      ultimaAtualizacao: "2h atrás",
      status: "ativo",
      descricao: "Predição baseada em sazonalidade e campanhas",
    },
    {
      nome: "ConversionPredict",
      tipo: "Taxa de Conversão",
      precisao: 91.8,
      ultimaAtualizacao: "4h atrás",
      status: "ativo",
      descricao: "Análise comportamental e perfil de leads",
    },
    {
      nome: "PriceOptimizer",
      tipo: "Precificação",
      precisao: 84.5,
      ultimaAtualizacao: "1h atrás",
      status: "treinando",
      descricao: "Estimativa de preços por região e tipologia",
    },
    {
      nome: "SeasonalTrend",
      tipo: "Demanda Sazonal",
      precisao: 93.2,
      ultimaAtualizacao: "6h atrás",
      status: "ativo",
      descricao: "Padrões sazonais e eventos do mercado",
    },
  ];

  const alertasPrevisao = [
    {
      tipo: "warning",
      titulo: "Queda prevista para Agosto",
      descricao: "Modelo indica redução de 12% nos leads orgânicos",
      probabilidade: 78,
      impacto: "Médio",
      acao: "Intensificar campanhas pagas",
    },
    {
      tipo: "success",
      titulo: "Pico esperado em Dezembro",
      descricao: "Demanda 35% acima da média devido às festas",
      probabilidade: 91,
      impacto: "Alto",
      acao: "Preparar estoque de imóveis premium",
    },
    {
      tipo: "info",
      titulo: "Mudança comportamental detectada",
      descricao: "Segmento jovens preferindo apartamentos menores",
      probabilidade: 85,
      impacto: "Baixo",
      acao: "Ajustar portfólio de produtos",
    },
  ];

  const cenarios = [
    {
      nome: "Conservador",
      probabilidade: 70,
      receita: "R$ 16.2M",
      leads: 2890,
      conversao: 21.5,
      cor: "bg-muted",
    },
    {
      nome: "Realista",
      probabilidade: 60,
      receita: "R$ 18.5M",
      leads: 3240,
      conversao: 23.8,
      cor: "bg-primary",
    },
    {
      nome: "Otimista",
      probabilidade: 25,
      receita: "R$ 21.8M",
      leads: 3890,
      conversao: 26.1,
      cor: "bg-success",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "ativo":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "treinando":
        return <Clock className="h-4 w-4 text-warning" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-danger" />;
    }
  };

  const getAlertIcon = (tipo: string) => {
    switch (tipo) {
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-warning" />;
      case "success":
        return <CheckCircle className="h-4 w-4 text-success" />;
      default:
        return <Brain className="h-4 w-4 text-primary" />;
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Previsões e Modelos Preditivos
            </h1>
            <p className="text-muted-foreground">
              IA aplicada para antecipar tendências do mercado imobiliário
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <BarChart3 className="h-4 w-4 mr-2" />
              Relatório
            </Button>
            <Button size="sm">
              <Brain className="h-4 w-4 mr-2" />
              Treinar Modelo
            </Button>
          </div>
        </div>

        {/* Métricas de Performance */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metricas.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        {/* Tabs de Previsões */}
        <Tabs value={periodoAtivo} onValueChange={setPeriodoAtivo} className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="trimestre" className="transition-colors hover:text-primary">Trimestre</TabsTrigger>
            <TabsTrigger value="semestre" className="transition-colors hover:text-primary">Semestre</TabsTrigger>
            <TabsTrigger value="ano" className="transition-colors hover:text-primary">Ano</TabsTrigger>
          </TabsList>

          <TabsContent value="trimestre" className="space-y-6">
            {/* Gráfico de Previsão */}
            <Card className="transition-all duration-200 hover:scale-[1.005]">
              <AreaChart
                title="Previsão de Leads - Q3/Q4 2024"
                data={previsaoTrimestral}
                color="#3b82f6"
                secondaryColor="#10b981"
                valueKey="value"
                secondaryKey="secondary"
              />
            </Card>

            {/* Cenários */}
            <Card className="transition-all duration-200 hover:scale-[1.005]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Cenários para Q4 2024
                </CardTitle>
                <CardDescription>
                  Diferentes projeções baseadas em variações do mercado
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  {cenarios.map((cenario, index) => (
                    <div key={index} className="p-4 rounded-lg border space-y-3 transition-all duration-200 hover:shadow-md">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">{cenario.nome}</h3>
                        <Badge className={cenario.cor}>
                          {cenario.probabilidade}%
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Receita</span>
                          <span className="font-medium">{cenario.receita}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Leads</span>
                          <span className="font-medium">{cenario.leads.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Conversão</span>
                          <span className="font-medium">{cenario.conversao}%</span>
                        </div>
                      </div>
                      <Progress value={cenario.probabilidade} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="semestre">
            <Card className="transition-all duration-200 hover:scale-[1.005]">
              <CardContent className="p-6">
                <div className="text-center space-y-2">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground" />
                  <h3 className="text-lg font-semibold">Previsão Semestral</h3>
                  <p className="text-muted-foreground">Funcionalidade em desenvolvimento</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ano">
            <Card className="transition-all duration-200 hover:scale-[1.005]">
              <CardContent className="p-6">
                <div className="text-center space-y-2">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground" />
                  <h3 className="text-lg font-semibold">Previsão Anual</h3>
                  <p className="text-muted-foreground">Funcionalidade em desenvolvimento</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Modelos e Alertas */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Modelos Ativos */}
          <Card className="transition-all duration-200 hover:scale-[1.005]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Modelos Preditivos
              </CardTitle>
              <CardDescription>
                Status e performance dos algoritmos de IA
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {modelos.map((modelo, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border transition-all duration-200 hover:shadow-md">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(modelo.status)}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{modelo.nome}</h4>
                        <Badge variant="outline" className="text-xs">
                          {modelo.tipo}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{modelo.descricao}</p>
                      <p className="text-xs text-muted-foreground">
                        Atualizado {modelo.ultimaAtualizacao}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-success">{modelo.precisao}%</p>
                    <p className="text-xs text-muted-foreground">Precisão</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Alertas e Insights */}
          <Card className="transition-all duration-200 hover:scale-[1.005]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Alertas Preditivos
              </CardTitle>
              <CardDescription>
                Insights automáticos baseados nos modelos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {alertasPrevisao.map((alerta, index) => (
                <div key={index} className="p-3 rounded-lg border space-y-2 transition-all duration-200 hover:shadow-md">
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alerta.tipo)}
                    <div className="flex-1 space-y-1">
                      <h4 className="font-medium">{alerta.titulo}</h4>
                      <p className="text-sm text-muted-foreground">{alerta.descricao}</p>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="text-muted-foreground">
                          Probabilidade: {alerta.probabilidade}%
                        </span>
                        <span className="text-muted-foreground">
                          Impacto: {alerta.impacto}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-primary}>{alerta.acao}</p>
                    <Button size="sm" variant="outline">Ação</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}