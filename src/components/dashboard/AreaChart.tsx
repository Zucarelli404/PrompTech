import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  AreaChart as RechartsAreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  ResponsiveContainer,
  Tooltip
} from "recharts";
// import { useTranslation } from "react-i18next"; // Importar useTranslation

interface AreaChartProps {
  title: string;
  data: Array<Record<string, any>>;
  color?: string;
  secondaryColor?: string;
  valueKey?: string;
  secondaryKey?: string;
  dateKey?: string;
}

export function AreaChart({ 
  title, 
  data, 
  color = "#3b82f6", 
  secondaryColor = "#10b981",
  valueKey = "value",
  secondaryKey = "secondary",
  dateKey = "date",
}: AreaChartProps) {
  // const { t } = useTranslation('common'); // Inicializar useTranslation

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsAreaChart data={data}>
              <defs>
                <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={color} stopOpacity={0}/>
                </linearGradient>
                {secondaryKey && (
                  <linearGradient id="colorSecondary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={secondaryColor} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={secondaryColor} stopOpacity={0}/>
                  </linearGradient>
                )}
              </defs>
              <XAxis 
                dataKey={dateKey}
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Area
                type="monotone"
                dataKey={valueKey}
                stroke={color}
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPrimary)"
              />
              {secondaryKey && (
                <Area
                  type="monotone"
                  dataKey={secondaryKey}
                  stroke={secondaryColor}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorSecondary)"
                />
              )}
            </RechartsAreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}