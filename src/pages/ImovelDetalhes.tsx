import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Building2, 
  MapPin, 
  Bath, 
  Bed, 
  Car, 
  ArrowLeft,
  Share2,
  Heart,
  Calculator,
  Users,
  Phone,
  Mail,
  Star,
  TrendingUp,
  Home,
  DollarSign,
  Calendar,
  User
} from "lucide-react";

// Dados dos imóveis (mesmo da página Imoveis.tsx)
const imoveis = [
  {
    id: 1,
    titulo: "Apartamento Moderno no Centro",
    preco: 850000,
    area: 120,
    quartos: 3,
    banheiros: 2,
    vagas: 2,
    endereco: "Rua das Palmeiras, 123 - Centro",
    bairro: "Centro",
    tipo: "apartamento",
    status: "venda",
    categoria: "luxo",
    valorM2: 7083,
    condominio: 680,
    iptu: 320,
    visitas: 156,
    interessados: 23,
    diasOnline: 15,
    rentabilidade: 0.85,
    image: "/placeholder.svg",
    descricao: "Apartamento completamente reformado com acabamentos de primeira linha. Localizado em uma das regiões mais valorizadas da cidade, oferece fácil acesso a comércios, restaurantes e transporte público.",
    caracteristicas: [
      "Cozinha gourmet com ilha",
      "Varanda com vista panorâmica",
      "Suíte master com closet",
      "2 vagas de garagem cobertas",
      "Portaria 24h",
      "Academia no condomínio",
      "Piscina aquecida",
      "Salão de festas"
    ],
    financiamento: {
      entrada: 170000,
      parcelas60x: 11333,
      parcelas120x: 6800,
      rendaMinima: 22666
    }
  },
  {
    id: 2,
    titulo: "Casa Térrea com Piscina",
    preco: 1200000,
    area: 250,
    quartos: 4,
    banheiros: 3,
    vagas: 3,
    endereco: "Av. dos Jardins, 456 - Bairro Nobre",
    bairro: "Bairro Nobre",
    tipo: "casa",
    status: "venda",
    categoria: "premium",
    valorM2: 4800,
    condominio: 0,
    iptu: 580,
    visitas: 89,
    interessados: 12,
    diasOnline: 32,
    rentabilidade: 0.72,
    image: "/placeholder.svg",
    descricao: "Casa térrea em condomínio fechado com amplo terreno e área de lazer completa. Perfeita para famílias que buscam conforto, segurança e qualidade de vida.",
    caracteristicas: [
      "Piscina com deck",
      "Churrasqueira gourmet",
      "Jardim paisagístico",
      "4 suítes com closet",
      "Escritório/home office",
      "Cozinha americana",
      "Garagem para 3 carros",
      "Sistema de segurança"
    ],
    financiamento: {
      entrada: 240000,
      parcelas60x: 16000,
      parcelas120x: 9600,
      rendaMinima: 32000
    }
  },
  {
    id: 3,
    titulo: "Loft Industrial Reformado",
    preco: 4500,
    area: 80,
    quartos: 1,
    banheiros: 1,
    vagas: 1,
    endereco: "Rua do Comércio, 789 - Vila Criativa",
    bairro: "Vila Criativa",
    tipo: "loft",
    status: "aluguel",
    categoria: "moderno",
    valorM2: 56.25,
    condominio: 380,
    iptu: 150,
    visitas: 234,
    interessados: 45,
    diasOnline: 8,
    rentabilidade: 1.2,
    image: "/placeholder.svg",
    descricao: "Loft único em antigo galpão industrial totalmente reformado. Ambiente amplo e moderno, ideal para jovens profissionais que valorizam design e praticidade.",
    caracteristicas: [
      "Pé direito alto (4m)",
      "Estrutura aparente",
      "Cozinha integrada",
      "Mezanino para escritório",
      "Vaga de garagem",
      "Portaria eletrônica",
      "Pet friendly",
      "Mobiliado"
    ],
    financiamento: {
      entrada: 0,
      parcelas60x: 4500,
      parcelas120x: 4500,
      rendaMinima: 13500
    }
  }
];

// Dados dos clientes (baseado na página Clientes.tsx)
const clientes = [
  {
    id: 1,
    nome: "Ana Silva",
    email: "ana.silva@email.com",
    telefone: "(11) 99999-1234",
    status: "lead_quente",
    score: 85,
    ultimoContato: "2024-01-15",
    tipoInteresse: "compra",
    orcamento: { min: 700000, max: 1000000 },
    preferencias: {
      tipo: ["apartamento"],
      bairros: ["Centro", "Vila Criativa"],
      quartos: { min: 2, max: 4 },
      area: { min: 80, max: 150 }
    },
    perfil: "Executiva, 35 anos, busca apartamento moderno para morar",
    avatar: "/placeholder.svg"
  },
  {
    id: 2,
    nome: "Carlos Mendes",
    email: "carlos.mendes@email.com",
    telefone: "(11) 98888-5678",
    status: "cliente",
    score: 92,
    ultimoContato: "2024-01-18",
    tipoInteresse: "compra",
    orcamento: { min: 1000000, max: 1500000 },
    preferencias: {
      tipo: ["casa", "cobertura"],
      bairros: ["Bairro Nobre", "Centro"],
      quartos: { min: 3, max: 5 },
      area: { min: 200, max: 350 }
    },
    perfil: "Empresário, 42 anos, família com 2 filhos",
    avatar: "/placeholder.svg"
  },
  {
    id: 3,
    nome: "Marina Costa",
    email: "marina.costa@email.com",
    telefone: "(11) 97777-9012",
    status: "lead_morno",
    score: 68,
    ultimoContato: "2024-01-10",
    tipoInteresse: "aluguel",
    orcamento: { min: 3000, max: 5000 },
    preferencias: {
      tipo: ["loft", "apartamento"],
      bairros: ["Vila Criativa", "Centro"],
      quartos: { min: 1, max: 2 },
      area: { min: 60, max: 100 }
    },
    perfil: "Designer, 28 anos, profissional criativa",
    avatar: "/placeholder.svg"
  },
  {
    id: 4,
    nome: "Roberto Santos",
    email: "roberto.santos@email.com",
    telefone: "(11) 96666-3456",
    status: "lead_quente",
    score: 78,
    ultimoContato: "2024-01-20",
    tipoInteresse: "compra",
    orcamento: { min: 800000, max: 1200000 },
    preferencias: {
      tipo: ["apartamento", "casa"],
      bairros: ["Centro", "Bairro Nobre"],
      quartos: { min: 3, max: 4 },
      area: { min: 100, max: 200 }
    },
    perfil: "Médico, 45 anos, investidor imobiliário",
    avatar: "/placeholder.svg"
  },
  {
    id: 5,
    nome: "Julia Oliveira",
    email: "julia.oliveira@email.com",
    telefone: "(11) 95555-7890",
    status: "cliente",
    score: 88,
    ultimoContato: "2024-01-22",
    tipoInteresse: "aluguel",
    orcamento: { min: 4000, max: 6000 },
    preferencias: {
      tipo: ["loft", "apartamento"],
      bairros: ["Vila Criativa"],
      quartos: { min: 1, max: 2 },
      area: { min: 70, max: 120 }
    },
    perfil: "Arquiteta, 32 anos, trabalha remotamente",
    avatar: "/placeholder.svg"
  },
  {
    id: 6,
    nome: "Fernando Silva",
    email: "fernando.silva@email.com",
    telefone: "(11) 94444-8901",
    status: "lead_quente",
    score: 82,
    ultimoContato: "2024-01-23",
    tipoInteresse: "compra",
    orcamento: { min: 1100000, max: 1400000 },
    preferencias: {
      tipo: ["casa", "cobertura"],
      bairros: ["Bairro Nobre", "Centro"],
      quartos: { min: 4, max: 5 },
      area: { min: 200, max: 300 }
    },
    perfil: "Advogado, 38 anos, família com 3 filhos",
    avatar: "/placeholder.svg"
  },
  {
    id: 7,
    nome: "Patricia Costa",
    email: "patricia.costa@email.com",
    telefone: "(11) 93333-2345",
    status: "cliente",
    score: 90,
    ultimoContato: "2024-01-24",
    tipoInteresse: "compra",
    orcamento: { min: 1000000, max: 1300000 },
    preferencias: {
      tipo: ["casa"],
      bairros: ["Bairro Nobre"],
      quartos: { min: 3, max: 4 },
      area: { min: 180, max: 280 }
    },
    perfil: "Médica, 41 anos, busca casa para a família",
    avatar: "/placeholder.svg"
  },
  {
    id: 8,
    nome: "Ricardo Moreira",
    email: "ricardo.moreira@email.com",
    telefone: "(11) 92222-5678",
    status: "lead_quente",
    score: 75,
    ultimoContato: "2024-01-19",
    tipoInteresse: "compra",
    orcamento: { min: 1150000, max: 1350000 },
    preferencias: {
      tipo: ["casa", "apartamento"],
      bairros: ["Bairro Nobre", "Centro"],
      quartos: { min: 4, max: 5 },
      area: { min: 220, max: 320 }
    },
    perfil: "Engenheiro, 45 anos, investidor imobiliário",
    avatar: "/placeholder.svg"
  }
];

export default function ImovelDetalhes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [abaSelecionada, setAbaSelecionada] = useState("detalhes");

  const imovel = imoveis.find(i => i.id === parseInt(id || "0"));

  if (!imovel) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">Imóvel não encontrado</h2>
        <Button onClick={() => navigate("/imoveis")}>Voltar para Imóveis</Button>
      </div>
    );
  }

  // Função para calcular compatibilidade entre cliente e imóvel
  const calcularCompatibilidade = (cliente: any, imovel: any) => {
    let score = 0;
    let maxScore = 0;

    // Verifica orçamento (30% do score)
    maxScore += 30;
    const precoImovel = imovel.status === 'aluguel' ? imovel.preco : imovel.preco;
    if (precoImovel >= cliente.orcamento.min && precoImovel <= cliente.orcamento.max) {
      score += 30;
    } else if (precoImovel <= cliente.orcamento.max * 1.1) {
      score += 20; // Tolerância de 10%
    }

    // Verifica tipo de imóvel (25% do score)
    maxScore += 25;
    if (cliente.preferencias.tipo.includes(imovel.tipo)) {
      score += 25;
    }

    // Verifica bairro (20% do score)
    maxScore += 20;
    if (cliente.preferencias.bairros.includes(imovel.bairro)) {
      score += 20;
    }

    // Verifica quartos (15% do score)
    maxScore += 15;
    if (imovel.quartos >= cliente.preferencias.quartos.min && 
        imovel.quartos <= cliente.preferencias.quartos.max) {
      score += 15;
    }

    // Verifica área (10% do score)
    maxScore += 10;
    if (imovel.area >= cliente.preferencias.area.min && 
        imovel.area <= cliente.preferencias.area.max) {
      score += 10;
    }

    return Math.round((score / maxScore) * 100);
  };

  // Filtra e ordena clientes compatíveis
  const clientesCompativeis = clientes
    .filter(cliente => cliente.tipoInteresse === imovel.status)
    .map(cliente => ({
      ...cliente,
      compatibilidade: calcularCompatibilidade(cliente, imovel)
    }))
    .filter(cliente => cliente.compatibilidade >= 25) // Mínimo 25% de compatibilidade
    .sort((a, b) => b.compatibilidade - a.compatibilidade);

  const formatarPreco = (preco: number, status: string) => {
    return new Intl.NumberFormat('pt-BR', { 
      style: 'currency', 
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(preco);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "cliente":
        return "bg-success text-success-foreground";
      case "lead_quente":
        return "bg-warning text-warning-foreground";
      case "lead_morno":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getCompatibilidadeColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-primary";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/imoveis")}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para Imóveis
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Compartilhar
          </Button>
          <Button variant="outline" size="sm">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Informações Principais */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <div className="aspect-video bg-muted relative overflow-hidden rounded-t-lg">
              <img 
                src={imovel.image} 
                alt={imovel.titulo}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 flex gap-2">
                <Badge variant={imovel.status === 'venda' ? 'default' : 'secondary'}>
                  {imovel.status === 'venda' ? 'Venda' : 'Aluguel'}
                </Badge>
                <Badge variant="outline" className="bg-background/80">
                  {imovel.categoria}
                </Badge>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="text-2xl">{imovel.titulo}</CardTitle>
              <div className="flex items-center text-muted-foreground">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{imovel.endereco}</span>
              </div>
            </CardHeader>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl text-primary">
                {formatarPreco(imovel.preco, imovel.status)}
                {imovel.status === 'aluguel' && <span className="text-lg font-normal">/mês</span>}
              </CardTitle>
              <div className="text-muted-foreground">
                {formatarPreco(imovel.valorM2, imovel.status)}/m²
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Home className="h-4 w-4 text-muted-foreground" />
                  <span>{imovel.area}m²</span>
                </div>
                {imovel.quartos > 0 && (
                  <div className="flex items-center gap-2">
                    <Bed className="h-4 w-4 text-muted-foreground" />
                    <span>{imovel.quartos} quartos</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Bath className="h-4 w-4 text-muted-foreground" />
                  <span>{imovel.banheiros} banheiros</span>
                </div>
                {imovel.vagas > 0 && (
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-muted-foreground" />
                    <span>{imovel.vagas} vagas</span>
                  </div>
                )}
              </div>
              
              {imovel.status === 'venda' && (
                <div className="space-y-2 text-sm border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Entrada (20%):</span>
                    <span className="font-medium">{formatarPreco(imovel.financiamento.entrada, 'venda')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">120x de:</span>
                    <span className="font-medium">{formatarPreco(imovel.financiamento.parcelas120x, 'aluguel')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Renda mínima:</span>
                    <span className="font-medium">{formatarPreco(imovel.financiamento.rendaMinima, 'aluguel')}</span>
                  </div>
                </div>
              )}

              {(imovel.condominio > 0 || imovel.iptu > 0) && (
                <div className="space-y-1 text-sm border-t pt-4 mt-4">
                  {imovel.condominio > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Condomínio:</span>
                      <span>{formatarPreco(imovel.condominio, 'aluguel')}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">IPTU:</span>
                    <span>{formatarPreco(imovel.iptu, 'aluguel')}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Estatísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Visitas:</span>
                <span className="font-medium">{imovel.visitas}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Interessados:</span>
                <span className="font-medium">{imovel.interessados}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Online há:</span>
                <span className="font-medium">{imovel.diasOnline} dias</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Rentabilidade:</span>
                <span className="font-medium text-success">{imovel.rentabilidade}%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tabs de Conteúdo */}
      <Tabs value={abaSelecionada} onValueChange={setAbaSelecionada}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="detalhes">Detalhes</TabsTrigger>
          <TabsTrigger value="clientes">
            Clientes Compatíveis
            <Badge variant="secondary" className="ml-2">
              {clientesCompativeis.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="financiamento">Financiamento</TabsTrigger>
        </TabsList>

        <TabsContent value="detalhes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Descrição</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {imovel.descricao}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Características</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {imovel.caracteristicas.map((caracteristica, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">{caracteristica}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clientes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Clientes que se Encaixam no Perfil
              </CardTitle>
              <CardDescription>
                Clientes com alta compatibilidade baseada em orçamento, preferências e perfil
              </CardDescription>
            </CardHeader>
            <CardContent>
              {clientesCompativeis.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Nenhum cliente compatível</h3>
                  <p className="text-muted-foreground">
                    Não foram encontrados clientes que se encaixam no perfil deste imóvel
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg font-semibold">
                      {clientesCompativeis.length} clientes encontrados
                    </h4>
                    <Button className="bg-primary hover:bg-primary/90">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      FAZER CAMPANHA
                    </Button>
                  </div>
                  {clientesCompativeis.map((cliente) => (
                    <div key={cliente.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={cliente.avatar} alt={cliente.nome} />
                          <AvatarFallback>
                            {cliente.nome.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{cliente.nome}</h4>
                            <Badge className={getStatusColor(cliente.status)}>
                              {cliente.status === 'cliente' ? 'Cliente' : 
                               cliente.status === 'lead_quente' ? 'Lead Quente' : 'Lead Morno'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{cliente.perfil}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {cliente.telefone}
                            </span>
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {cliente.email}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right space-y-2">
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-warning" />
                          <span className="text-sm font-medium">Score: {cliente.score}</span>
                        </div>
                        <div className={`text-lg font-bold ${getCompatibilidadeColor(cliente.compatibilidade)}`}>
                          {cliente.compatibilidade}% compatível
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Phone className="h-4 w-4 mr-1" />
                            Ligar
                          </Button>
                          <Button size="sm">
                            <Mail className="h-4 w-4 mr-1" />
                            Email
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financiamento" className="space-y-6">
          {imovel.status === 'venda' ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Simulação de Financiamento
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Opções de Pagamento</h4>
                    <div className="space-y-3">
                      <div className="p-3 border rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">À Vista</span>
                          <Badge variant="secondary">Desconto 8%</Badge>
                        </div>
                        <div className="text-2xl font-bold text-primary">
                          {formatarPreco(imovel.preco * 0.92, 'venda')}
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">Financiamento 60x</span>
                          <Badge variant="outline">Taxa 8.5% a.a.</Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="text-lg font-semibold">
                            Entrada: {formatarPreco(imovel.financiamento.entrada, 'venda')}
                          </div>
                          <div className="text-lg font-semibold">
                            + 60x de {formatarPreco(imovel.financiamento.parcelas60x, 'aluguel')}
                          </div>
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">Financiamento 120x</span>
                          <Badge variant="outline">Taxa 9.2% a.a.</Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="text-lg font-semibold">
                            Entrada: {formatarPreco(imovel.financiamento.entrada, 'venda')}
                          </div>
                          <div className="text-lg font-semibold">
                            + 120x de {formatarPreco(imovel.financiamento.parcelas120x, 'aluguel')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Requisitos</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Renda mínima comprovada:</span>
                        <span className="font-medium">{formatarPreco(imovel.financiamento.rendaMinima, 'aluguel')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Entrada mínima:</span>
                        <span className="font-medium">20% do valor</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">FGTS:</span>
                        <span className="font-medium text-success">Aceito</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subsídio Gov.:</span>
                        <span className="font-medium text-success">Disponível</span>
                      </div>
                    </div>
                    <div className="pt-4 border-t">
                      <h5 className="font-medium mb-2">Documentos Necessários:</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• RG e CPF</li>
                        <li>• Comprovante de renda</li>
                        <li>• Extratos bancários (3 meses)</li>
                        <li>• Declaração de Imposto de Renda</li>
                        <li>• Comprovante de residência</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Informações de Locação
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Custos Mensais</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Aluguel:</span>
                        <span className="font-medium">{formatarPreco(imovel.preco, 'aluguel')}</span>
                      </div>
                      {imovel.condominio > 0 && (
                        <div className="flex justify-between">
                          <span>Condomínio:</span>
                          <span className="font-medium">{formatarPreco(imovel.condominio, 'aluguel')}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>IPTU:</span>
                        <span className="font-medium">{formatarPreco(imovel.iptu, 'aluguel')}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2 font-semibold">
                        <span>Total:</span>
                        <span>{formatarPreco(imovel.preco + (imovel.condominio || 0) + imovel.iptu, 'aluguel')}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Requisitos</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Renda mínima:</span>
                        <span className="font-medium">{formatarPreco(imovel.preco * 3, 'aluguel')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Caução:</span>
                        <span className="font-medium">3 aluguéis</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Fiador:</span>
                        <span className="font-medium">Necessário</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}