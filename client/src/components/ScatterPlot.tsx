import { Card } from "@/components/ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { StudentData } from "@shared/schema";

interface ScatterPlotProps {
  data: StudentData[];
  xKey: keyof StudentData;
  yKey: keyof StudentData;
  xLabel: string;
  yLabel: string;
  title: string;
}

const GENDER_COLORS = {
  Male: "hsl(var(--chart-1))",
  Female: "hsl(var(--chart-3))",
  Other: "hsl(var(--chart-4))",
};

export default function ScatterPlot({ data, xKey, yKey, xLabel, yLabel, title }: ScatterPlotProps) {
  const groupedData = {
    Male: data.filter(d => d.gender === "Male"),
    Female: data.filter(d => d.gender === "Female"),
    Other: data.filter(d => d.gender === "Other"),
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length > 0) {
      const student = payload[0].payload;
      return (
        <Card className="p-3 shadow-lg">
          <div className="space-y-1">
            <p className="font-semibold text-sm">{student.student_id}</p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
              <span className="text-muted-foreground">{xLabel}:</span>
              <span className="font-medium">{student[xKey]}</span>
              <span className="text-muted-foreground">{yLabel}:</span>
              <span className="font-medium">{student[yKey]}</span>
              <span className="text-muted-foreground">Gender:</span>
              <span className="font-medium">{student.gender}</span>
              <span className="text-muted-foreground">Attendance:</span>
              <span className="font-medium">{student.attendance_percentage.toFixed(1)}%</span>
            </div>
          </div>
        </Card>
      );
    }
    return null;
  };

  return (
    <Card className="p-6" data-testid="chart-scatter">
      <h3 className="text-lg font-semibold mb-1 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground mb-6">
        Explore relationships between student habits and performance
      </p>
      <ResponsiveContainer width="100%" height={350}>
        <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
          <XAxis 
            type="number" 
            dataKey={xKey} 
            name={xLabel} 
            label={{ value: xLabel, position: 'insideBottom', offset: -10, style: { fontSize: 13, fill: 'hsl(var(--muted-foreground))' } }}
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            type="number" 
            dataKey={yKey} 
            name={yLabel}
            label={{ value: yLabel, angle: -90, position: 'insideLeft', style: { fontSize: 13, fill: 'hsl(var(--muted-foreground))' } }}
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 12 }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
          <Legend 
            wrapperStyle={{ fontSize: 13 }}
            iconType="circle"
          />
          <Scatter 
            name="Male" 
            data={groupedData.Male} 
            fill={GENDER_COLORS.Male}
            opacity={0.7}
          />
          <Scatter 
            name="Female" 
            data={groupedData.Female} 
            fill={GENDER_COLORS.Female}
            opacity={0.7}
          />
          <Scatter 
            name="Other" 
            data={groupedData.Other} 
            fill={GENDER_COLORS.Other}
            opacity={0.7}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </Card>
  );
}
