import StatCard from '../StatCard';
import { Users, GraduationCap, TrendingUp, Clock } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
      <StatCard 
        label="Total Students" 
        value="1,002" 
        icon={Users}
      />
      <StatCard 
        label="Average Score" 
        value="68.5" 
        icon={GraduationCap}
        trend={{ value: 5.2, isPositive: true }}
      />
      <StatCard 
        label="Avg Study Hours" 
        value="3.6" 
        icon={Clock}
      />
      <StatCard 
        label="Top Performers" 
        value="247" 
        icon={TrendingUp}
        trend={{ value: 12.4, isPositive: true }}
      />
    </div>
  );
}
