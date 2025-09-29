import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";
// import { useTranslation } from "react-i18next"; // Importar useTranslation

interface FunnelData {
  stage: string;
  count: number;
  percentage: number;
  color: string;
}

interface FunnelChartProps {
  data: FunnelData[];
  title: string;
}

export function FunnelChart({ data, title }: FunnelChartProps) {
  // const { t } = useTranslation('common'); // Inicializar useTranslation

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item) => (
            <div key={item.stage} className="flex items-center justify-between">
              <div className="flex items-center space-x-3 flex-1">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }} />
                <span className="text-sm font-medium">{item.stage}</span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground">
                  {item.count.toLocaleString()}
                </span>
                <div className="w-20 text-right">
                  <span className="text-sm font-semibold">{item.percentage}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="horizontal">
              <XAxis type="number" hide />
              <YAxis 
                dataKey="stage" 
                type="category" 
                width={80}
                tick={{ fontSize: 12 }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}