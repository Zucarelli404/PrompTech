import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Clock } from "lucide-react";
// import { cn } from "@/lib/utils"; // Removido pois 'cn' não é usado diretamente aqui

interface AlertItem {
  id: string;
  title: string;
  description: string;
  type: "success" | "warning" | "danger" | "info";
  timestamp: string;
  priority: "high" | "medium" | "low";
}

interface AlertCardProps {
  title: string;
  alerts: AlertItem[];
}

export function AlertCard({ title, alerts }: AlertCardProps) {
  const getAlertIcon = (type: AlertItem["type"]) => {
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

  const getPriorityBadge = (priority: AlertItem["priority"]) => {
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
      <Badge variant={variants[priority]} className="text-xs">
        {labels[priority]}
      </Badge>
    );
  };

  const getAlertVariant = (type: AlertItem["type"]) => {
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
          {alerts.length === 0 ? (
            <Alert className="border-success/20 bg-success-light/10">
              <CheckCircle className="h-4 w-4 text-success" />
              <AlertDescription className="text-success-foreground">
                Nenhum alerta ativo no momento
              </AlertDescription>
            </Alert>
          ) : (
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
                      {alert.timestamp}
                    </div>
                  </div>
                </div>
              </Alert>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}