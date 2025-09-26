import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Loader2 } from "lucide-react";
import { useImovel } from "@/hooks/use-imoveis";
import { ImovelHeader } from "@/components/imovel-detalhes/ImovelHeader";
import { ImovelOverview } from "@/components/imovel-detalhes/ImovelOverview";
import { ImovelDetailsCard } from "@/components/imovel-detalhes/ImovelDetailsCard";
import { ImovelStatsCard } from "@/components/imovel-detalhes/ImovelStatsCard";
import { ImovelDescriptionAndFeatures } from "@/components/imovel-detalhes/ImovelDescriptionAndFeatures";
import { ImovelFinancingSimulation } from "@/components/imovel-detalhes/ImovelFinancingSimulation";
import { ImovelRentalInfo } from "@/components/imovel-detalhes/ImovelRentalInfo";
import { ImovelCompatibleClients } from "@/components/imovel-detalhes/ImovelCompatibleClients";

// Dados dos clientes (baseado na página Clientes.tsx) - Mantidos mockados por enquanto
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
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [abaSelecionada, setAbaSelecionada] = useState("detalhes");

  const { data: imovel, isLoading, isError, error } = useImovel(id || "");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Carregando detalhes do imóvel...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">Erro ao carregar imóvel</h2>
        <p className="text-muted-foreground mb-4">{error?.message || "Ocorreu um erro inesperado."}</p>
        <Button onClick={() => navigate("/imoveis")}>Voltar para Imóveis</Button>
      </div>
    );
  }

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
    const formatted = new Intl.NumberFormat('pt-BR', { 
      style: 'currency', 
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(preco);
    return status === 'aluguel' ? `${formatted}/mês` : formatted;
  };

  return (
    <div className="space-y-6">
      <ImovelHeader />

      {/* Informações Principais */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ImovelOverview imovel={imovel} />
        </div>

        <div className="space-y-4">
          <ImovelDetailsCard imovel={imovel} formatarPreco={formatarPreco} />
          <ImovelStatsCard imovel={imovel} />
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
          <ImovelDescriptionAndFeatures imovel={imovel} />
        </TabsContent>

        <TabsContent value="clientes" className="space-y-6">
          <ImovelCompatibleClients clientesCompativeis={clientesCompativeis} />
        </TabsContent>

        <TabsContent value="financiamento" className="space-y-6">
          {imovel.status === 'venda' ? (
            <ImovelFinancingSimulation imovel={imovel} formatarPreco={formatarPreco} />
          ) : (
            <ImovelRentalInfo imovel={imovel} formatarPreco={formatarPreco} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}