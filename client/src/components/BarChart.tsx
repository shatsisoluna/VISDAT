import { Card } from "@/components/ui/card";
import { BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { StudentData } from "@shared/schema";

interface BarChartProps {
  data: StudentData[];
  title: string;
  description: string;
  groupBy: keyof StudentData;
  valueKey: keyof StudentData;
  valueLabel: string;
}

export default function BarChart({ data, title, description, groupBy, valueKey, valueLabel }: BarChartProps) {
  const aggregateData = () => {
    const groups = data.reduce((acc, student) => {
      const key = String(student[groupBy]);
      if (!acc[key]) {
        acc[key] = { values: [], count: 0 };
      }
      acc[key].values.push(Number(student[valueKey]));
      acc[key].count++;
      return acc;
    }, {} as Record<string, { values: number[], count: number }>);

    return Object.entries(groups).map(([key, { values, count }]) => ({
      name: key,
      average: values.reduce((sum, val) => sum + val, 0) / values.length,
      count,
    })).sort((a, b) => {
      const order = ["None", "High School", "Bachelor", "Master", "Poor", "Fair", "Good", "Average"];
      const aIndex = order.indexOf(a.name);
      const bIndex = order.indexOf(b.name);
      if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
      return a.name.localeCompare(b.name);
    });
  };

  const chartData = aggregateData();

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length > 0) {
      const data = payload[0].payload;
      return (
        <Card className="p-3 shadow-lg">
          <div className="space-y-1">
            <p className="font-semibold text-sm">{data.name}</p>
            <div className="text-xs space-y-0.5">
              <p className="text-muted-foreground">
                Avg {valueLabel}: <span className="font-medium text-foreground">{data.average.toFixed(1)}</span>
              </p>
              <p className="text-muted-foreground">
                Students: <span className="font-medium text-foreground">{data.count}</span>
              </p>
            </div>
          </div>
        </Card>
      );
    }
    return null;
  };

  return (
    <Card className="p-6" data-testid="chart-bar">
      <h3 className="text-lg font-semibold mb-1 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground mb-6">{description}</p>
      <ResponsiveContainer width="100%" height={280}>
        <RechartsBar data={chartData} margin={{ top: 10, right: 10, bottom: 40, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
          <XAxis 
            dataKey="name" 
            angle={-15}
            textAnchor="end"
            height={70}
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            label={{ value: `Avg ${valueLabel}`, angle: -90, position: 'insideLeft', style: { fontSize: 13, fill: 'hsl(var(--muted-foreground))' } }}
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 12 }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent))', opacity: 0.3 }} />
          <Bar 
            dataKey="average" 
            fill="hsl(var(--chart-2))" 
            radius={[4, 4, 0, 0]}
            name={`Avg ${valueLabel}`}
          />
        </RechartsBar>
      </ResponsiveContainer>
    </Card>
  );
}
