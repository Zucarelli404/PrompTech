import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Column {
  key: string;
  header: string;
  type?: "text" | "number" | "currency" | "percentage" | "badge";
  badgeVariant?: "default" | "success" | "warning" | "danger";
}

interface DataTableProps {
  title: string;
  columns: Column[];
  data: Array<Record<string, any>>;
  maxRows?: number;
}

export function DataTable({ title, columns, data, maxRows = 10 }: DataTableProps) {
  const displayData = data.slice(0, maxRows);

  const formatValue = (value: any, column: Column) => {
    if (value == null) return "-";

    switch (column.type) {
      case "currency":
        return new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
        }).format(value);
      case "percentage":
        return `${value}%`;
      case "number":
        return value.toLocaleString("pt-BR");
      case "badge":
        return (
          <Badge variant={column.badgeVariant || "default"} className="text-xs">
            {value}
          </Badge>
        );
      default:
        return value;
    }
  };

  const getBadgeVariant = (value: any): "default" | "success" | "warning" | "danger" => {
    if (typeof value === "string") {
      const lower = value.toLowerCase();
      if (lower.includes("ganho") || lower.includes("aprovado") || lower.includes("ativo")) {
        return "success";
      }
      if (lower.includes("perdido") || lower.includes("rejeitado")) {
        return "danger";
      }
      if (lower.includes("pendente") || lower.includes("análise")) {
        return "warning";
      }
    }
    return "default";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="text-left py-3 px-2 text-sm font-medium text-muted-foreground"
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayData.map((row, index) => (
                <tr
                  key={index}
                  className={cn(
                    "border-b last:border-b-0 hover:bg-muted/50 transition-colors",
                    index % 2 === 0 ? "bg-card" : "bg-muted/20"
                  )}
                >
                  {columns.map((column) => (
                    <td key={column.key} className="py-3 px-2 text-sm">
                      {column.type === "badge" ? (
                        <Badge variant={getBadgeVariant(row[column.key])} className="text-xs">
                          {row[column.key]}
                        </Badge>
                      ) : (
                        formatValue(row[column.key], column)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {data.length > maxRows && (
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              Mostrando {maxRows} de {data.length} registros
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}