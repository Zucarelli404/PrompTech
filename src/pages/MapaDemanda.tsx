import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"; // Removido pois não é utilizado
import { 
  MapPin, 
  TrendingUp, 
  TrendingDown,
  Users,
  // DollarSign, // Removido pois não é utilizado
  // Home, // Removido pois não é utilizado
  Target,
  BarChart3,
  Activity,
  Zap
} from "lucide-react";

// Dados de demanda por região
const dadosDemanda = [
  {
    id: 1,
    bairro: "Centro",
    demanda: 85,
    tendencia: "alta",
    precoMedio: 7500,
    variacao: 12.5,
    imoveis: 156,
    procuras: 1240,
    perfil: "Executivos e profissionais liberais",
    tipoPreferido: "Apartamentos 2-3 quartos",
    faixaEtaria: "28-45 anos",
    rendaMedia: 8500,
    tempoBusca: 45,
    coordenadas: { lat: -23.5505, lng: -46.6333 }
  },
  {
    id: 2,
    bairro: "Beira Mar",
    demanda: 92,
    tendencia: "muito_alta",
    precoMedio: 12800,
    variacao: 18.3,
    imoveis: 89,
    procuras: 2100,
    perfil: "Investidores e alta renda",
    tipoPreferido: "Coberturas e apartamentos de luxo",
    faixaEtaria: "35-60 anos",
    rendaMedia: 25000,
    tempoBusca: 60,
    coordenadas: { lat: -23.5489, lng: -46.6388 }
  },
  {
    id: 3,
    bairro: "Vila Criativa",
    demanda: 78,
    tendencia: "alta",
    precoMedio: 4200,
    variacao: 8.7,
    imoveis: 234,
    procuras: 890,
    perfil: "Jovens profissionais e artistas",
    tipoPreferido: "Lofts e studios",
    faixaEtaria: "22-35 anos",
    rendaMedia: 4500,
    tempoBusca: 30,
    coordenadas: { lat: -23.5523, lng: -46.6437 }
  },
  {
    id: 4,
    bairro: "Bairro Nobre",
    demanda: 88,
    tendencia: "alta",
    precoMedio: 9200,
    variacao: 15.2,
    imoveis: 67,
    procuras: 756,
    perfil: "Famílias de alta renda",
    tipoPreferido: "Casas de 4+ quartos",
    faixaEtaria: "30-50 anos",
    rendaMedia: 18000,
    tempoBusca: 75,
    coordenadas: { lat: -23.5456, lng: -46.6298 }
  },
  {
    id: 5,
    bairro: "Campus",
    demanda: 95,
    tendencia: "muito_alta",
    precoMedio: 1850,
    variacao: 22.1,
    imoveis: 345,
    procuras: 3200,
    perfil: "Estudantes universitários",
    tipoPreferido: "Kitnets e quitinetes",
    faixaEtaria: "18-25 anos",
    rendaMedia: 2800,
    tempoBusca: 15,
    coordenadas: { lat: -23.5578, lng: -46.6289 }
  },
  {
    id: 6,
    bairro: "Centro Empresarial",
    demanda: 73,
    tendencia: "media",
    precoMedio: 8500,
    variacao: 5.4,
    imoveis: 123,
    procuras: 456,
    perfil: "Empresas e escritórios",
    tipoPreferido: "Salas comerciais",
    faixaEtaria: "N/A",
    rendaMedia: 15000,
    tempoBusca: 90,
    coordenadas: { lat: -23.5467, lng: -46.6356 }
  }
];

const insights = [
  {
    titulo: "Campus em Alta Demanda",
    descricao: "Região universitária apresenta 95% de procura, ideal para investimento em kitnets",
    tipo: "oportunidade",
    urgencia: "alta",
    impacto: "Retorno de 22% a.a."
  },
  {
    titulo: "Beira Mar Valorizada",
    descricao: "Imóveis de luxo com valorização de 18.3% no último ano",
    tipo: "tendencia",
    urgencia: "media",
    impacto: "Mercado premium aquecido"
  },
  {
    titulo: "Centro Estável",
    descricao: "Demanda consistente para apartamentos executivos de 2-3 quartos",
    tipo: "estabilidade",
    urgencia: "baixa",
    impacto: "Investimento seguro"
  }
];

const estatisticasGerais = {
  demandaMediaGeral: 85.2,
  variacacaoMediaPrecos: 13.7,
  tempoMedioBusca: 52,
  totalProcuras: 8642,
  regioesEmAlta: 4,
  oportunidadesDetectadas: 12
};

export default function MapaDemanda() {
  const [filtroTendencia, setFiltroTendencia] = useState("todas");
  const [ordenacao, setOrdenacao] = useState("demanda");

  const regioesFiltradas = dadosDemanda
    .filter(regiao => filtroTendencia === "todas" || regiao.tendencia === filtroTendencia)
    .sort((a, b) => {
      switch (ordenacao) {
        case "demanda":
          return b.demanda - a.demanda;
        case "preco":
          return b.precoMedio - a.precoMedio;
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

  const formatarPreco = (preco: number) => {
    return new Intl.NumberFormat('pt-BR', { 
      style: 'currency', 
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(preco);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Mapa de Demanda</h1>
          <p className="text-muted-foreground">
            Análise geográfica da demanda imobiliária por região
          </p>
        </div>

        {/* Estatísticas Gerais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Demanda Média</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estatisticasGerais.demandaMediaGeral}%</div>
              <p className="text-xs text-muted-foreground">
                Todas as regiões
              </p>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Valorização Média</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{estatisticasGerais.variacacaoMediaPrecos}%</div>
              <p className="text-xs text-muted-foreground">
                Último ano
              </p>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Procuras Totais</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estatisticasGerais.totalProcuras.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Último mês
              </p>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Oportunidades</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estatisticasGerais.oportunidadesDetectadas}</div>
              <p className="text-xs text-muted-foreground">
                Identificadas
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Insights Principais */}
        <Card className="transition-all duration-200 hover:scale-[1.005]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Insights do Mercado
            </CardTitle>
            <CardDescription>Análises e oportunidades detectadas automaticamente</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {insights.map((insight, index) => (
                <div key={index} className="p-4 border rounded-lg transition-all duration-200 hover:shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <Badge 
                      variant={insight.urgencia === 'alta' ? 'destructive' : 
                               insight.urgencia === 'media' ? 'default' : 'secondary'}
                    >
                      {insight.urgencia === 'alta' ? 'Urgente' : 
                       insight.urgencia === 'media' ? 'Importante' : 'Informativo'}
                    </Badge>
                    <Badge variant="outline">{insight.tipo}</Badge>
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
            <CardTitle className="text-lg">Filtros e Ordenação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Select value={filtroTendencia} onValueChange={setFiltroTendencia}>
                <SelectTrigger className="w-full sm:w-48 transition-all duration-200 hover:border-primary">
                  <SelectValue placeholder="Filtrar por tendência" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas as Tendências</SelectItem>
                  <SelectItem value="muito_alta">Muito Alta</SelectItem>
                  <SelectItem value="alta">Alta</SelectItem>
                  <SelectItem value="media">Média</SelectItem>
                  <SelectItem value="baixa">Baixa</SelectItem>
                </SelectContent>
              </Select>

              <Select value={ordenacao} onValueChange={setOrdenacao}>
                <SelectTrigger className="w-full sm:w-48 transition-all duration-200 hover:border-primary">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="demanda">Demanda</SelectItem>
                  <SelectItem value="preco">Preço Médio</SelectItem>
                  <SelectItem value="variacao">Variação %</SelectItem>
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
            Visualização Geográfica
          </CardTitle>
          <CardDescription>Mapa de calor da demanda por região</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-muted rounded-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-success/20">
              {/* Simulação de pontos no mapa */}
              {dadosDemanda.map((regiao, index) => (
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
              <h4 className="font-semibold mb-2">Legenda</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span>90%+ (Muito Alta)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <span>80-89% (Alta)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span>70-79% (Média)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-muted-foreground rounded-full"></div>
                  <span>&lt;70% (Baixa)</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista Detalhada por Região */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {regioesFiltradas.map((regiao) => (
          <Card key={regiao.id} className="hover:shadow-lg transition-shadow transition-all duration-200 hover:scale-[1.01]">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  {regiao.bairro}
                </CardTitle>
                <Badge className={getTendenciaColor(regiao.tendencia)}>
                  {getTendenciaIcon(regiao.tendencia)}
                  {regiao.tendencia.replace('_', ' ').toUpperCase()}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Métricas Principais */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Índice de Demanda</p>
                  <div className="flex items-center gap-2">
                    <div className="text-2xl font-bold text-primary">{regiao.demanda}%</div>
                    <div className="text-sm text-success">+{regiao.variacao}%</div>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Preço Médio</p>
                  <div className="text-xl font-semibold">{formatarPreco(regiao.precoMedio)}</div>
                </div>
              </div>

              {/* Estatísticas Detalhadas */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Imóveis:</span>
                  <span className="ml-2 font-medium">{regiao.imoveis}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Procuras:</span>
                  <span className="ml-2 font-medium">{regiao.procuras}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Tempo médio:</span>
                  <span className="ml-2 font-medium">{regiao.tempoBusca} dias</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Renda média:</span>
                  <span className="ml-2 font-medium">{formatarPreco(regiao.rendaMedia)}</span>
                </div>
              </div>

              {/* Perfil do Cliente */}
              <div className="space-y-2 pt-2 border-t">
                <h4 className="font-semibold text-sm">Perfil da Demanda</h4>
                <div className="space-y-1 text-sm">
                  <div>
                    <span className="text-muted-foreground">Público:</span>
                    <span className="ml-2">{regiao.perfil}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Preferência:</span>
                    <span className="ml-2">{regiao.tipoPreferido}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Faixa etária:</span>
                    <span className="ml-2">{regiao.faixaEtaria}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button size="sm" className="flex-1">Análise Detalhada</Button>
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
            <h3 className="text-lg font-semibold mb-2">Nenhuma região encontrada</h3>
            <p className="text-muted-foreground">
              Tente ajustar os filtros de tendência
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}