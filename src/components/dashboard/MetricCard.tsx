import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
// import { useTranslation } from "react-i18next"; // Importar useTranslation

interface MetricCardProps {
  title: string;
  value: string | number;
  description?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  variant?: "default" | "success" | "warning" | "danger";
  icon?: React.ReactNode;
}

export function MetricCard({
  title,
  value,
  description,
  trend,
  trendValue,
  variant = "default",
  icon,
}: MetricCardProps) {
  // const { t } = useTranslation('common'); // Inicializar useTranslation

  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-success" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-danger" />;
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "success":
        return "border-success/20 bg-success-light/10";
      case "warning":
        return "border-warning/20 bg-warning-light/10";
      case "danger":
        return "border-danger/20 bg-danger-light/10";
      default:
        return "border-border";
    }
  };

  return (
    <Card className={cn("transition-all duration-200 hover:shadow-lg", getVariantStyles())}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-card-foreground">{value}</div>
        {(description || trendValue) && (
          <div className="flex items-center space-x-2 mt-2">
            {trend && getTrendIcon()}
            <p className="text-xs text-muted-foreground">
              {trendValue && (
                <span className={cn(
                  trend === "up" ? "text-success" : 
                  trend === "down" ? "text-danger" : "text-muted-foreground"
                )}>
                  {trendValue}
                </span>
              )}
              {trendValue && description && " "}
              {description}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}