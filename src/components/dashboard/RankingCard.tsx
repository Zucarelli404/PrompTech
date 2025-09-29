import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, MapPin, Users } from "lucide-react";
import { cn } from "@/lib/utils";
// import { useTranslation } from "react-i18next"; // Importar useTranslation

interface RankingItem {
  name: string;
  value: number;
  change: number;
  subtitle?: string;
}

interface RankingCardProps {
  title: string;
  items: RankingItem[];
  valueType?: "number" | "currency" | "percentage";
  icon?: "trend" | "map" | "users";
}

export function RankingCard({ 
  title, 
  items, 
  valueType = "number",
  icon = "trend" 
}: RankingCardProps) {
  // const { t } = useTranslation('common'); // Inicializar useTranslation

  const getIcon = () => {
    switch (icon) {
      case "map":
        return <MapPin className="h-5 w-5" />;
      case "users":
        return <Users className="h-5 w-5" />;
      default:
        return <TrendingUp className="h-5 w-5" />;
    }
  };

  const formatValue = (value: number) => {
    switch (valueType) {
      case "currency":
        return new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(value);
      case "percentage":
        return `${value.toFixed(1)}%`;
      default:
        return value.toLocaleString("pt-BR");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-lg font-semibold">
          {getIcon()}
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 transition-all duration-200 hover:shadow-sm">
              <div className="flex items-center space-x-3">
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold",
                  index === 0 ? "bg-primary text-primary-foreground" :
                  index === 1 ? "bg-success text-success-foreground" :
                  index === 2 ? "bg-warning text-warning-foreground" :
                  "bg-muted text-muted-foreground"
                )}>
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-sm">{item.name}</p>
                  {item.subtitle && (
                    <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-sm">{formatValue(item.value)}</p>
                <p className={cn(
                  "text-xs flex items-center",
                  item.change > 0 ? "text-success" :
                  item.change < 0 ? "text-danger" :
                  "text-muted-foreground"
                )}>
                  {item.change > 0 && "+"}
                  {item.change.toFixed(1)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}