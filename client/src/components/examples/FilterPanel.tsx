import { useState } from 'react';
import FilterPanel from '../FilterPanel';
import { FilterState } from '@shared/schema';

export default function FilterPanelExample() {
  const [filters, setFilters] = useState<FilterState>({
    ageRange: [17, 24],
    genderFilter: ["Male", "Female", "Other"],
    studyHoursRange: [0, 8],
    socialMediaRange: [0, 7],
    attendanceRange: [0, 100],
    sleepHoursRange: [3, 10],
    dietQuality: ["Poor", "Fair", "Good"],
    exerciseRange: [0, 7],
    parentalEducation: ["None", "High School", "Bachelor", "Master"],
    internetQuality: ["Poor", "Average", "Good"],
    mentalHealthRange: [1, 10],
    partTimeJob: ["Yes", "No"],
    extracurricular: ["Yes", "No"],
    examScoreRange: [0, 100],
  });

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters({ ...filters, ...newFilters });
    console.log('Filters changed:', newFilters);
  };

  return (
    <div className="max-w-sm p-6">
      <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
    </div>
  );
}
