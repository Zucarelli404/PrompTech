import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  MessageCircle, 
  Eye, 
  Phone, 
  Mail, 
  Calendar, 
  MapPin,
  DollarSign,
  Home,
  Clock,
  Star,
  Users
} from "lucide-react";

interface ClientListProps {
  searchTerm: string;
  filters: {
    status: string;
    cidade: string;
    tipologia: string;
    faixaRenda: string;
    origem: string;
    timeframe: string;
  };
}

// Mock data for clients
const mockClients = [
  {
    id: 1,
    nome: "Ana Silva",
    email: "ana.silva@email.com",
    telefone: "(11) 99999-1234",
    cidade: "São Paulo",
    bairro: "Vila Madalena",
    status: "qualificado",
    tipologia: "2-quartos",
    faixaRenda: "10k-20k",
    origem: "meta",
    timeframe: "3-meses",
    parcela: "R$ 3.500",
    entrada: "R$ 50.000",
    score: 85,
    ultimoContato: "2024-01-15",
    visitas: 2,
    propensao: "alta",
  },
  {
    id: 2,
    nome: "Carlos Santos",
    email: "carlos@email.com",
    telefone: "(11) 98888-5678",
    cidade: "São Paulo",
    bairro: "Pinheiros",
    status: "visita",
    tipologia: "3-quartos",
    faixaRenda: "20k-50k",
    origem: "google",
    timeframe: "imediato",
    parcela: "R$ 5.200",
    entrada: "R$ 80.000",
    score: 92,
    ultimoContato: "2024-01-16",
    visitas: 1,
    propensao: "muito-alta",
  },
  {
    id: 3,
    nome: "Mariana Costa",
    email: "mariana.costa@email.com",
    telefone: "(11) 97777-9012",
    cidade: "São Paulo",
    bairro: "Moema",
    status: "proposta",
    tipologia: "1-quarto",
    faixaRenda: "5k-10k",
    origem: "instagram",
    timeframe: "6-meses",
    parcela: "R$ 2.800",
    entrada: "R$ 35.000",
    score: 78,
    ultimoContato: "2024-01-14",
    visitas: 3,
    propensao: "media",
  },
  {
    id: 4,
    nome: "Roberto Lima",
    email: "roberto.lima@email.com",
    telefone: "(11) 96666-3456",
    cidade: "Rio de Janeiro",
    bairro: "Copacabana",
    status: "novo",
    tipologia: "studio",
    faixaRenda: "ate-5k",
    origem: "olx",
    timeframe: "mais-6",
    parcela: "R$ 1.800",
    entrada: "R$ 25.000",
    score: 65,
    ultimoContato: "2024-01-16",
    visitas: 0,
    propensao: "baixa",
  },
  {
    id: 5,
    nome: "Julia Oliveira",
    email: "julia@email.com",
    telefone: "(11) 95555-7890",
    cidade: "São Paulo",
    bairro: "Itaim Bibi",
    status: "ganho",
    tipologia: "cobertura",
    faixaRenda: "acima-50k",
    origem: "indicacao",
    timeframe: "imediato",
    parcela: "R$ 12.000",
    entrada: "R$ 200.000",
    score: 98,
    ultimoContato: "2024-01-10",
    visitas: 4,
    propensao: "convertido",
  },
];

const statusColors = {
  novo: "bg-blue-500/10 text-blue-700 border-blue-200",
  qualificado: "bg-green-500/10 text-green-700 border-green-200",
  visita: "bg-orange-500/10 text-orange-700 border-orange-200",
  proposta: "bg-purple-500/10 text-purple-700 border-purple-200",
  ganho: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
  perdido: "bg-red-500/10 text-red-700 border-red-200",
};

const propensaoColors = {
  "muito-alta": "text-emerald-600",
  alta: "text-green-600",
  media: "text-yellow-600",
  baixa: "text-red-600",
  convertido: "text-blue-600",
};

export function ClientList({ searchTerm, filters }: ClientListProps) {
  const [expandedClient, setExpandedClient] = useState<number | null>(null);

  // Filter clients based on search term and filters
  const filteredClients = mockClients.filter((client) => {
    const matchesSearch = 
      client.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.telefone.includes(searchTerm);

    const matchesFilters = 
      (filters.status === "all" || client.status === filters.status) &&
      (filters.cidade === "all" || client.cidade.toLowerCase().replace(" ", "-") === filters.cidade) &&
      (filters.tipologia === "all" || client.tipologia === filters.tipologia) &&
      (filters.faixaRenda === "all" || client.faixaRenda === filters.faixaRenda) &&
      (filters.origem === "all" || client.origem === filters.origem) &&
      (filters.timeframe === "all" || client.timeframe === filters.timeframe);

    return matchesSearch && matchesFilters;
  });

  const handleWhatsAppClick = (telefone: string, nome: string) => {
    const cleanPhone = telefone.replace(/\D/g, "");
    const message = `Olá ${nome}! Entrando em contato sobre sua busca por imóveis. Como posso ajudar?`;
    const whatsappUrl = `https://wa.me/55${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      novo: "Novo",
      qualificado: "Qualificado",
      visita: "Visita Agendada",
      proposta: "Proposta Enviada",
      ganho: "Ganho",
      perdido: "Perdido",
    };
    return labels[status as keyof typeof labels] || status;
  };

  const getPropensaoLabel = (propensao: string) => {
    const labels = {
      "muito-alta": "Muito Alta",
      alta: "Alta",
      media: "Média",
      baixa: "Baixa",
      convertido: "Convertido",
    };
    return labels[propensao as keyof typeof labels] || propensao;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filteredClients.length} cliente{filteredClients.length !== 1 ? "s" : ""} encontrado{filteredClients.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="grid gap-4">
        {filteredClients.map((client) => (
          <Card key={client.id} className="overflow-hidden transition-all duration-200 hover:shadow-lg hover:scale-[1.01]">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                {/* Client Info */}
                <div className="flex gap-4 flex-1">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {client.nome.split(" ").map(n => n[0]).join("").toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 space-y-3">
                    {/* Header Row */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg text-foreground">
                          {client.nome}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {client.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {client.telefone}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Badge className={statusColors[client.status as keyof typeof statusColors]}>
                          {getStatusLabel(client.status)}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-3 w-3 text-yellow-500" />
                          <span className="font-medium">{client.score}</span>
                        </div>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{client.bairro}, {client.cidade}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Home className="h-4 w-4 text-muted-foreground" />
                        <span>{client.tipologia.replace("-", " ")}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span>{client.parcela}/mês</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>Última: {new Date(client.ultimoContato).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {/* Metrics Row */}
                    <div className="flex items-center gap-6 text-sm">
                      <span className="text-muted-foreground">
                        <strong>{client.visitas}</strong> visita{client.visitas !== 1 ? "s" : ""}
                      </span>
                      <span className="text-muted-foreground">
                        Entrada: <strong>{client.entrada}</strong>
                      </span>
                      <span className="text-muted-foreground">
                        Canal: <strong className="capitalize">{client.origem}</strong>
                      </span>
                      <span className={`font-medium ${propensaoColors[client.propensao as keyof typeof propensaoColors]}`}>
                        Propensão: {getPropensaoLabel(client.propensao)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Saiba mais
                  </Button>
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => handleWhatsAppClick(client.telefone, client.nome)}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    WhatsApp
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredClients.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-muted-foreground">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">Nenhum cliente encontrado</h3>
                <p>Tente ajustar os filtros ou termo de busca.</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}