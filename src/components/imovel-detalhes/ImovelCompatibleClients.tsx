import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, Phone, Mail, Star, TrendingUp } from "lucide-react";

interface Client {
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
  clientesCompativeis: Client[];
}

export function ImovelCompatibleClients({ clientesCompativeis }: ImovelCompatibleClientsProps) {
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