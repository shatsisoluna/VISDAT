import DashboardHeader from '../DashboardHeader';

export default function DashboardHeaderExample() {
  return (
    <div>
      <DashboardHeader 
        totalStudents={1002} 
        filteredStudents={756}
        onResetFilters={() => console.log('Reset filters triggered')}
      />
    </div>
  );
}
