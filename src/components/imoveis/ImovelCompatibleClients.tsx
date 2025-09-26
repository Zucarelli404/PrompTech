import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, Phone, Mail, Star, TrendingUp } from "lucide-react";
import { Imovel } from "@/types/imovel";
// import { formatarPreco } from "@/lib/utils"; // Removido pois não é utilizado

// Mock data for clients (moved here for modularity)
const mockClientes = [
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

interface ClienteCompativel {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  status: string;
  score: number;
  ultimoContato: string;
  tipoInteresse: string;
  orcamento: { min: number; max: number };
  preferencias: {
    tipo: string[];
    bairros: string[];
    quartos: { min: number; max: number };
    area: { min: number; max: number };
  };
  perfil: string;
  avatar: string;
  compatibilidade: number;
}

interface ImovelCompatibleClientsProps {
  imovel: Imovel;
}

export function ImovelCompatibleClients({ imovel }: ImovelCompatibleClientsProps) {
  // Função para calcular compatibilidade entre cliente e imóvel
  const calcularCompatibilidade = (cliente: any, imovel: Imovel) => {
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
  const clientesCompativeis: ClienteCompativel[] = mockClientes
    .filter(cliente => cliente.tipoInteresse === imovel.status)
    .map(cliente => ({
      ...cliente,
      compatibilidade: calcularCompatibilidade(cliente, imovel)
    }))
    .filter(cliente => cliente.compatibilidade >= 25) // Mínimo 25% de compatibilidade
    .sort((a, b) => b.compatibilidade - a.compatibilidade);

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
  );
}