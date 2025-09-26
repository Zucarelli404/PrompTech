import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  Building2, // Removido Users
  DollarSign, 
  Calendar,
  BarChart3,
  PieChart,
  LineChart,
  Download
} from "lucide-react";
import { AreaChart } from "@/components/dashboard/AreaChart";
import { FunnelChart } from "@/components/dashboard/FunnelChart";

const Analises = () => {
  const conversionMetrics = [
    { stage: "Visitantes", total: 12450, conversion: 100, color: "bg-blue-500" },
    { stage: "Leads", total: 3890, conversion: 31.2, color: "bg-green-500" },
    { stage: "Qualificados", total: 1245, conversion: 32.0, color: "bg-yellow-500" },
    { stage: "Propostas", total: 456, conversion: 36.6, color: "bg-orange-500" },
    { stage: "Vendas", total: 89, conversion: 19.5, color: "bg-red-500" }
  ];

  const segmentAnalysis = [
    { segment: "Jovens Profissionais", percentage: 35, growth: 12.5, trend: "up" },
    { segment: "Famílias", percentage: 28, growth: 8.2, trend: "up" },
    { segment: "Investidores", percentage: 22, growth: -3.1, trend: "down" },
    { segment: "Aposentados", percentage: 15, growth: 5.7, trend: "up" }
  ];

  const propertyPerformance = [
    { type: "Apartamentos", sales: 156, avgPrice: "R$ 320K", performance: 92 },
    { type: "Casas", sales: 89, avgPrice: "R$ 480K", performance: 78 },
    { type: "Comerciais", sales: 34, avgPrice: "R$ 650K", performance: 85 },
    { type: "Terrenos", sales: 23, avgPrice: "R$ 180K", performance: 65 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Análises Avançadas</h1>
          <p className="text-muted-foreground mt-2">
            Insights detalhados sobre performance e tendências do mercado
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Exportar Dados
        </Button>
      </div>

      <Tabs defaultValue="conversion" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="conversion" className="flex items-center gap-2 transition-colors hover:text-primary">
            <BarChart3 className="h-4 w-4" />
            Conversão
          </TabsTrigger>
          <TabsTrigger value="segments" className="flex items-center gap-2 transition-colors hover:text-primary">
            <PieChart className="h-4 w-4" />
            Segmentos
          </TabsTrigger>
          <TabsTrigger value="properties" className="flex items-center gap-2 transition-colors hover:text-primary">
            <Building2 className="h-4 w-4" />
            Imóveis
          </TabsTrigger>
          <TabsTrigger value="trends" className="flex items-center gap-2 transition-colors hover:text-primary">
            <LineChart className="h-4 w-4" />
            Tendências
          </TabsTrigger>
        </TabsList>

        <TabsContent value="conversion" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader>
                <CardTitle>Funil de Conversão</CardTitle>
                <CardDescription>
                  Análise detalhada do processo de vendas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FunnelChart 
                  title="Funil de Conversão"
                  data={[
                    { stage: "Visitantes", count: 12450, percentage: 100, color: "#3b82f6" },
                    { stage: "Leads", count: 3890, percentage: 31.2, color: "#10b981" },
                    { stage: "Qualificados", count: 1245, percentage: 32.0, color: "#f59e0b" },
                    { stage: "Propostas", count: 456, percentage: 36.6, color: "#f97316" },
                    { stage: "Vendas", count: 89, percentage: 19.5, color: "#ef4444" }
                  ]}
                />
              </CardContent>
            </Card>

            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader>
                <CardTitle>Métricas de Conversão</CardTitle>
                <CardDescription>
                  Taxas de conversão por etapa do funil
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {conversionMetrics.map((metric) => ( // Removido 'index'
                  <div key={metric.stage} className="flex items-center justify-between transition-all duration-200 hover:bg-muted/50 p-2 rounded-md">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${metric.color}`} />
                      <span className="font-medium">{metric.stage}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{metric.total.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">
                        {metric.conversion}%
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
                <CardTitle>Análise de Segmentos</CardTitle>
                <CardDescription>
                  Distribuição e performance por segmento de cliente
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
                      {segment.percentage}% do total
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader>
                <CardTitle>Crescimento por Segmento</CardTitle>
                <CardDescription>
                  Evolução mensal dos diferentes segmentos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AreaChart 
                  title="Crescimento por Segmento"
                  data={[
                    { date: "Jan", value: 1200, secondary: 980 },
                    { date: "Fev", value: 1350, secondary: 1020 },
                    { date: "Mar", value: 1450, secondary: 1100 },
                    { date: "Abr", value: 1580, secondary: 1180 }
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="properties" className="space-y-6">
          <div className="grid gap-6">
            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader>
                <CardTitle>Performance por Tipo de Imóvel</CardTitle>
                <CardDescription>
                  Análise de vendas e preços médios por categoria
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {propertyPerformance.map((property) => (
                    <div key={property.type} className="grid grid-cols-4 gap-4 items-center transition-all duration-200 hover:bg-muted/50 p-2 rounded-md">
                      <div className="font-medium">{property.type}</div>
                      <div className="text-center">
                        <div className="font-bold">{property.sales}</div>
                        <div className="text-sm text-muted-foreground">vendas</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold">{property.avgPrice}</div>
                        <div className="text-sm text-muted-foreground">preço médio</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={property.performance} className="flex-1" />
                        <span className="text-sm">{property.performance}%</span>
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
            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Crescimento Mensal
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+12.5%</div>
                <p className="text-xs text-muted-foreground">
                  vs. mês anterior
                </p>
              </CardContent>
            </Card>

            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Ticket Médio
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">R$ 385K</div>
                <p className="text-xs text-muted-foreground">
                  +8.2% vs. trimestre anterior
                </p>
              </CardContent>
            </Card>

            <Card className="transition-all duration-200 hover:scale-[1.01]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Tempo de Venda
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">28 dias</div>
                <p className="text-xs text-muted-foreground">
                  -5 dias vs. média histórica
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader>
              <CardTitle>Tendências do Mercado</CardTitle>
              <CardDescription>
                Principais insights e tendências identificadas
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-2 rounded-md transition-all duration-200 hover:bg-muted/50">
                  <Badge variant="secondary">Tendência</Badge>
                  <div>
                    <div className="font-medium">Crescimento em apartamentos compactos</div>
                    <div className="text-sm text-muted-foreground">
                      Imóveis de 1-2 quartos têm maior procura entre jovens profissionais
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-2 rounded-md transition-all duration-200 hover:bg-muted/50">
                  <Badge variant="secondary">Oportunidade</Badge>
                  <div>
                    <div className="font-medium">Segmento de investidores em expansão</div>
                    <div className="text-sm text-muted-foreground">
                      Crescimento de 15% na procura por imóveis para investimento
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-2 rounded-md transition-all duration-200 hover:bg-muted/50">
                  <Badge variant="secondary">Alerta</Badge>
                  <div>
                    <div className="font-medium">Queda na conversão de leads orgânicos</div>
                    <div className="text-sm text-muted-foreground">
                      Necessário revisar estratégia de marketing digital
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analises;