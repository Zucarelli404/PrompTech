import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Clock } from "lucide-react";
import { useAlertas } from "@/hooks/use-alertas"; // Importando o hook useAlertas
import { Alerta } from "@/types/alerta"; // Importando o tipo Alerta
import { Button } from "@/components/ui/button"; // Importando Button para o estado de erro
import { Loader2 } from "lucide-react"; // Importando Loader2 para o estado de carregamento

interface AlertCardProps {
  title: string;
  // alerts: AlertItem[]; // Removido, pois os alertas serão buscados via hook
}

export function AlertCard({ title }: AlertCardProps) {
  const { data: alerts, isLoading, isError, error } = useAlertas();

  const getAlertIcon = (type: Alerta["type"]) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-4 w-4" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4" />;
      case "danger":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  const getPriorityBadge = (priority: Alerta["priority"]) => {
    const variants = {
      high: "danger" as const,
      medium: "warning" as const,
      low: "secondary" as const,
    };
    
    const labels = {
      high: "Alta",
      medium: "Média",
      low: "Baixa",
    };

    return (
      <Badge variant={variants[priority || "low"]} className="text-xs">
        {labels[priority || "low"]}
      </Badge>
    );
  };

  const getAlertVariant = (type: Alerta["type"]) => {
    switch (type) {
      case "success":
        return "border-success/20 bg-success-light/10";
      case "warning":
        return "border-warning/20 bg-warning-light/10";
      case "danger":
        return "border-danger/20 bg-danger-light/10";
      default:
        return "border-primary/20 bg-primary-light/10";
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center min-h-[200px]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2 text-muted-foreground">Carregando alertas...</p>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center min-h-[200px] text-center text-destructive">
          <AlertTriangle className="h-12 w-12 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Erro ao carregar alertas</h3>
          <p className="text-muted-foreground">{error?.message || "Ocorreu um erro inesperado."}</p>
          <Button onClick={() => window.location.reload()} className="mt-4">Tentar novamente</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-lg font-semibold">
          <AlertTriangle className="h-5 w-5" />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {(alerts && alerts.length > 0) ? (
            alerts.map((alert) => (
              <Alert key={alert.id} className={getAlertVariant(alert.type)}>
                <div className="flex items-start space-x-2">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <AlertDescription className="font-medium text-sm">
                        {alert.title}
                      </AlertDescription>
                      {getPriorityBadge(alert.priority)}
                    </div>
                    <AlertDescription className="text-xs text-muted-foreground">
                      {alert.description}
                    </AlertDescription>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {alert.timestamp ? new Date(alert.timestamp).toLocaleString() : 'N/A'}
                    </div>
                  </div>
                </div>
              </Alert>
            ))
          ) : (
            <Alert className="border-success/20 bg-success-light/10">
              <CheckCircle className="h-4 w-4 text-success" />
              <AlertDescription className="text-success-foreground">
                Nenhum alerta ativo no momento
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}