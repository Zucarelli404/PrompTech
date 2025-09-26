import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, Phone, Mail, Star, TrendingUp, Loader2 } from "lucide-react";
import { Imovel } from "@/types/imovel";
import { Cliente } from "@/types/cliente";
import { useClientes } from "@/hooks/use-clientes";
import { useTranslation } from "react-i18next"; // Importar useTranslation

interface ClientWithCompatibility extends Cliente {
  compatibilidade?: number;
}

interface ImovelCompatibleClientsTabProps {
  imovel: Imovel;
}

export function ImovelCompatibleClientsTab({ imovel }: ImovelCompatibleClientsTabProps) {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const { data: allClients, isLoading, isError, error } = useClientes();

  // Function to calculate compatibility between client and property
  const calcularCompatibilidade = (cliente: Cliente, imovel: Imovel) => {
    let score = 0;
    let maxScore = 0;

    // Verifica orçamento (30% do score)
    maxScore += 30;
    const precoImovel = imovel.status === 'aluguel' ? imovel.preco : imovel.preco;
    if (cliente.orcamento_min !== undefined && cliente.orcamento_max !== undefined) {
      if (precoImovel >= cliente.orcamento_min && precoImovel <= cliente.orcamento_max) {
        score += 30;
      } else if (precoImovel <= (cliente.orcamento_max || 0) * 1.1) {
        score += 20; // Tolerância de 10%
      }
    }

    // Verifica tipo de imóvel (25% do score)
    maxScore += 25;
    if (cliente.preferencias_tipo && cliente.preferencias_tipo.includes(imovel.tipo)) {
      score += 25;
    }

    // Verifica bairro (20% do score)
    maxScore += 20;
    if (cliente.preferencias_bairros && cliente.preferencias_bairros.includes(imovel.bairro)) {
      score += 20;
    }

    // Verifica quartos (15% do score)
    maxScore += 15;
    if (cliente.preferencias_quartos_min !== undefined && cliente.preferencias_quartos_max !== undefined) {
      if (imovel.quartos >= cliente.preferencias_quartos_min && 
          imovel.quartos <= cliente.preferencias_quartos_max) {
        score += 15;
      }
    }

    // Verifica área (10% do score)
    maxScore += 10;
    if (cliente.preferencias_area_min !== undefined && cliente.preferencias_area_max !== undefined) {
      if (imovel.area >= cliente.preferencias_area_min && 
          imovel.area <= cliente.preferencias_area_max) {
        score += 10;
      }
    }

    return Math.round((score / maxScore) * 100);
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center min-h-[200px]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2 text-muted-foreground">{t("loading_compatible_clients")}</p>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center min-h-[200px] text-center text-destructive">
          <Users className="h-12 w-12 mb-4" />
          <h3 className="text-lg font-semibold mb-2">{t("error_loading_clients")}</h3>
          <p className="text-muted-foreground">{error?.message || t("unexpected_error_occurred")}</p>
        </CardContent>
      </Card>
    );
  }

  // Filter and sort compatible clients
  const clientesCompativeis: ClientWithCompatibility[] = (allClients || [])
    .filter(cliente => cliente.tipo_interesse === imovel.status)
    .map(cliente => ({
      ...cliente,
      compatibilidade: calcularCompatibilidade(cliente, imovel)
    }))
    .filter(cliente => (cliente.compatibilidade || 0) >= 25) // Mínimo 25% de compatibilidade
    .sort((a, b) => (b.compatibilidade || 0) - (a.compatibilidade || 0));

  const getStatusColor = (status: string | undefined) => {
    if (!status) return "bg-muted text-muted-foreground";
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

  const getCompatibilidadeColor = (score: number | undefined) => {
    if (score === undefined) return "text-muted-foreground";
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-primary";
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            {t("clients_matching_profile")}
          </CardTitle>
          <CardDescription>
            {t("high_compatibility_clients")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {clientesCompativeis.length === 0 ? (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">{t("no_compatible_clients")}</h3>
              <p className="text-muted-foreground">
                {t("no_clients_match_property_profile")}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-semibold">
                  {t("clients_found", { count: clientesCompativeis.length, count_plural: clientesCompativeis.length !== 1 ? "s" : "" })}
                </h4>
                <Button className="bg-primary hover:bg-primary/90">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  {t("make_campaign")}
                </Button>
              </div>
              {clientesCompativeis.map((cliente) => (
                <div key={cliente.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={cliente.avatar_url || "/placeholder.svg"} alt={cliente.nome} />
                      <AvatarFallback>
                        {cliente.nome.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{cliente.nome}</h4>
                        <Badge className={getStatusColor(cliente.status)}>
                          {cliente.status === 'cliente' ? t("client") : 
                           cliente.status === 'lead_quente' ? t("hot_lead") : t("warm_lead")}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{cliente.perfil}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        {cliente.telefone && (
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {cliente.telefone}
                          </span>
                        )}
                        {cliente.email && (
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {cliente.email}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right space-y-2">
                    {cliente.score !== undefined && (
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-warning" />
                        <span className="text-sm font-medium">{t("score")} {cliente.score}</span>
                      </div>
                    )}
                    <div className={`text-lg font-bold ${getCompatibilidadeColor(cliente.compatibilidade)}`}>
                      {cliente.compatibilidade}% {t("compatible")}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Phone className="h-4 w-4 mr-1" />
                        {t("call")}
                      </Button>
                      <Button size="sm">
                        <Mail className="h-4 w-4 mr-1" />
                        {t("email_button")}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}