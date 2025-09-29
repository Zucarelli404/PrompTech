import { useState } from "react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { AreaChart } from "@/components/dashboard/AreaChart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"; // Adicionado importação para Tabs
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
  Users,
  // Loader2 // Removido importação não utilizada
} from "lucide-react";
import { useTranslation } from "react-i18next"; // Importar useTranslation

export default function Previsoes() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const [periodoAtivo, setPeriodoAtivo] = useState("trimestre");

  const metricas = [
    {
      title: t("model_accuracy"),
      value: "87.3%",
      description: t("last_6_months"),
      trend: "up" as const,
      trendValue: "+2.1%",
      variant: "success" as const,
      icon: <Target className="h-4 w-4" />,
    },
    {
      title: t("forecast_q4"),
      value: "R$ 18.5M",
      description: t("estimated_revenue"),
      trend: "up" as const,
      trendValue: "+12%",
      icon: <DollarSign className="h-4 w-4" />,
    },
    {
      title: t("expected_leads"),
      value: "3,240",
      description: t("next_90_days"),
      trend: "up" as const,
      trendValue: "+8.5%",
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: t("confidence_score"),
      value: "92%",
      description: t("reliability"),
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
      tipo: t("volume_of_leads"),
      precisao: 87.3,
      ultimaAtualizacao: "2h atrás",
      status: "ativo",
      descricao: t("prediction_seasonality_campaigns"),
    },
    {
      nome: "ConversionPredict",
      tipo: t("conversion_rate"),
      precisao: 91.8,
      ultimaAtualizacao: "4h atrás",
      status: "ativo",
      descricao: t("behavioral_analysis_lead_profile"),
    },
    {
      nome: "PriceOptimizer",
      tipo: t("pricing"),
      precisao: 84.5,
      ultimaAtualizacao: "1h atrás",
      status: "treinando",
      descricao: t("price_estimation_region_typology"),
    },
    {
      nome: "SeasonalTrend",
      tipo: t("seasonal_demand"),
      precisao: 93.2,
      ultimaAtualizacao: "6h atrás",
      status: "ativo",
      descricao: t("seasonal_patterns_market_events"),
    },
  ];

  const alertasPrevisao = [
    {
      tipo: "warning",
      titulo: t("predicted_drop_august"),
      descricao: t("model_indicates_reduction"),
      probabilidade: 78,
      impacto: t("medium_impact"),
      acao: t("intensify_paid_campaigns"),
    },
    {
      tipo: "success",
      titulo: t("peak_expected_december"),
      descricao: t("demand_above_average"),
      probabilidade: 91,
      impacto: t("high_impact"),
      acao: t("prepare_premium_properties"),
    },
    {
      tipo: "info",
      titulo: t("behavioral_change_detected"),
      descricao: t("young_segment_preferring_smaller_apartments"),
      probabilidade: 85,
      impacto: t("low_impact"),
      acao: t("adjust_product_portfolio"),
    },
  ];

  const cenarios = [
    {
      nome: t("conservative"),
      probabilidade: 70,
      receita: "R$ 16.2M",
      leads: 2890,
      conversao: 21.5,
      cor: "bg-muted",
    },
    {
      nome: t("realistic"),
      probabilidade: 60,
      receita: "R$ 18.5M",
      leads: 3240,
      conversao: 23.8,
      cor: "bg-primary",
    },
    {
      nome: t("optimistic"),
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
              {t("forecasts_predictive_models")}
            </h1>
            <p className="text-muted-foreground">
              {t("ai_applied_market_trends")}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <BarChart3 className="h-4 w-4 mr-2" />
              {t("reports")}
            </Button>
            <Button size="sm">
              <Brain className="h-4 w-4 mr-2" />
              {t("train_model")}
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
            <TabsTrigger value="trimestre" className="transition-colors hover:text-primary">{t("quarter")}</TabsTrigger>
            <TabsTrigger value="semestre" className="transition-colors hover:text-primary">{t("semester")}</TabsTrigger>
            <TabsTrigger value="ano" className="transition-colors hover:text-primary">{t("year")}</TabsTrigger>
          </TabsList>

          <TabsContent value="trimestre" className="space-y-6">
            {/* Gráfico de Previsão */}
            <Card className="transition-all duration-200 hover:scale-[1.005]">
              <AreaChart
                title={t("forecast_chart")}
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
                  {t("scenarios_q4")}
                </CardTitle>
                <CardDescription>
                  {t("different_projections_market_variations")}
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
                          <span className="text-sm text-muted-foreground">{t("revenue")}</span>
                          <span className="font-medium">{cenario.receita}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">{t("leads")}</span>
                          <span className="font-medium">{cenario.leads.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">{t("conversion")}</span>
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
                  <h3 className="text-lg font-semibold">{t("semiannual_forecast")}</h3>
                  <p className="text-muted-foreground">{t("feature_in_development")}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ano">
            <Card className="transition-all duration-200 hover:scale-[1.005]">
              <CardContent className="p-6">
                <div className="text-center space-y-2">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground" />
                  <h3 className="text-lg font-semibold">{t("annual_forecast")}</h3>
                  <p className="text-muted-foreground">{t("feature_in_development")}</p>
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
                {t("predictive_models_label")}
              </CardTitle>
              <CardDescription>
                {t("ai_algorithms_status_performance")}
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
                        {t("last_updated")} {modelo.ultimaAtualizacao}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-success">{modelo.precisao}%</p>
                    <p className="text-xs text-muted-foreground">{t("accuracy")}</p>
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
                {t("predictive_alerts")}
              </CardTitle>
              <CardDescription>
                {t("auto_insights_based_on_models")}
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
                          {t("probability")}: {alerta.probabilidade}%
                        </span>
                        <span className="text-muted-foreground">
                          {t("impact")}: {alerta.impacto}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-primary">{alerta.acao}</p>
                    <Button size="sm" variant="outline">{t("action")}</Button>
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