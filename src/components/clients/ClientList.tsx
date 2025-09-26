import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  MessageCircle, 
  Eye, 
  Phone, 
  Mail, 
  MapPin,
  DollarSign,
  Home,
  Clock,
  Star,
  Users,
  Loader2
} from "lucide-react";
import { useClientes } from "@/hooks/use-clientes";
import { Cliente } from "@/types/cliente";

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

const statusColors = {
  novo: "bg-blue-500/10 text-blue-700 border-blue-200",
  qualificado: "bg-green-500/10 text-green-700 border-green-200",
  visita: "bg-orange-500/10 text-orange-700 border-orange-200",
  proposta: "bg-purple-500/10 text-purple-700 border-purple-200",
  ganho: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
  perdido: "bg-red-500/10 text-red-700 border-red-200",
  lead_quente: "bg-yellow-500/10 text-yellow-700 border-yellow-200",
  lead_morno: "bg-indigo-500/10 text-indigo-700 border-indigo-200",
  cliente: "bg-blue-500/10 text-blue-700 border-blue-200",
};

const propensaoColors = {
  "muito-alta": "text-emerald-600",
  alta: "text-green-600",
  media: "text-yellow-600",
  baixa: "text-red-600",
  convertido: "text-blue-600",
};

export function ClientList({ searchTerm, filters }: ClientListProps) {
  const { data: clients, isLoading, isError, error } = useClientes();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Carregando clientes...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[200px] text-center text-destructive">
        <Users className="h-12 w-12 mb-4" />
        <h3 className="text-lg font-semibold mb-2">Erro ao carregar clientes</h3>
        <p className="text-muted-foreground">{error?.message || "Ocorreu um erro inesperado."}</p>
      </div>
    );
  }

  // Filter clients based on search term and filters
  const filteredClients: Cliente[] = clients?.filter((client) => {
    const matchesSearch = 
      client.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (client.telefone && client.telefone.includes(searchTerm));

    const matchesFilters = 
      (filters.status === "all" || client.status === filters.status) &&
      (filters.cidade === "all" || (client.cidade && client.cidade.toLowerCase().replace(" ", "-") === filters.cidade)) &&
      (filters.tipologia === "all" || client.tipologia === filters.tipologia) &&
      (filters.faixaRenda === "all" || client.faixa_renda === filters.faixaRenda) &&
      (filters.origem === "all" || client.origem === filters.origem) &&
      (filters.timeframe === "all" || client.timeframe === filters.timeframe);

    return matchesSearch && matchesFilters;
  }) || [];

  const handleWhatsAppClick = (telefone: string | undefined, nome: string) => {
    if (!telefone) return;
    const cleanPhone = telefone.replace(/\D/g, "");
    const message = `Olá ${nome}! Entrando em contato sobre sua busca por imóveis. Como posso ajudar?`;
    const whatsappUrl = `https://wa.me/55${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const getStatusLabel = (status: string | undefined) => {
    if (!status) return "-";
    const labels: { [key: string]: string } = {
      novo: "Novo",
      qualificado: "Qualificado",
      visita: "Visita Agendada",
      proposta: "Proposta Enviada",
      ganho: "Ganho",
      perdido: "Perdido",
      lead_quente: "Lead Quente",
      lead_morno: "Lead Morno",
      cliente: "Cliente",
    };
    return labels[status] || status;
  };

  const getPropensaoLabel = (propensao: string | undefined) => {
    if (!propensao) return "-";
    const labels: { [key: string]: string } = {
      "muito-alta": "Muito Alta",
      alta: "Alta",
      media: "Média",
      baixa: "Baixa",
      convertido: "Convertido",
    };
    return labels[propensao] || propensao;
  };

  const formatCurrency = (value: number | undefined) => {
    if (value === undefined || value === null) return "-";
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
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
                          {client.email && (
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {client.email}
                            </span>
                          )}
                          {client.telefone && (
                            <span className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {client.telefone}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {client.status && (
                          <Badge className={statusColors[client.status as keyof typeof statusColors]}>
                            {getStatusLabel(client.status)}
                          </Badge>
                        )}
                        {client.score !== undefined && (
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="h-3 w-3 text-yellow-500" />
                            <span className="font-medium">{client.score}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      {(client.bairro || client.cidade) && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{client.bairro}{client.bairro && client.cidade && ", "}{client.cidade}</span>
                        </div>
                      )}
                      
                      {client.tipologia && (
                        <div className="flex items-center gap-2">
                          <Home className="h-4 w-4 text-muted-foreground" />
                          <span>{client.tipologia.replace("-", " ")}</span>
                        </div>
                      )}
                      
                      {client.parcela_estimada !== undefined && (
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <span>{formatCurrency(client.parcela_estimada)}/mês</span>
                        </div>
                      )}
                      
                      {client.ultimo_contato && (
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>Última: {new Date(client.ultimo_contato).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>

                    {/* Metrics Row */}
                    <div className="flex items-center gap-6 text-sm">
                      {client.visitas_agendadas !== undefined && (
                        <span className="text-muted-foreground">
                          <strong>{client.visitas_agendadas}</strong> visita{client.visitas_agendadas !== 1 ? "s" : ""}
                        </span>
                      )}
                      {client.entrada_estimada !== undefined && (
                        <span className="text-muted-foreground">
                          Entrada: <strong>{formatCurrency(client.entrada_estimada)}</strong>
                        </span>
                      )}
                      {client.origem && (
                        <span className="text-muted-foreground">
                          Canal: <strong className="capitalize">{client.origem}</strong>
                        </span>
                      )}
                      {client.propensao && (
                        <span className={`font-medium ${propensaoColors[client.propensao as keyof typeof propensaoColors]}`}>
                          Propensão: {getPropensaoLabel(client.propensao)}
                        </span>
                      )}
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