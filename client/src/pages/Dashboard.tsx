import { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse';
import { StudentData, FilterState } from '@shared/schema';
import DashboardHeader from '@/components/DashboardHeader';
import StatCard from '@/components/StatCard';
import FilterPanel from '@/components/FilterPanel';
import ScatterPlot from '@/components/ScatterPlot';
import BarChart from '@/components/BarChart';
import { Users, GraduationCap, Clock, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function Dashboard() {
  const [allStudents, setAllStudents] = useState<StudentData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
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

  useEffect(() => {
    fetch('/api/student-data')
      .then(response => {
        console.log('Fetch response status:', response.status);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.text();
      })
      .then(csvText => {
        console.log('CSV loaded, length:', csvText.length, 'characters');
        Papa.parse(csvText, {
          header: true,
          delimiter: ';',
          skipEmptyLines: true,
          dynamicTyping: false,
          complete: (results) => {
            console.log('Parse complete, rows:', results.data.length);
            const parsedData = results.data.map((row: any) => ({
              student_id: row.student_id,
              age: parseFloat(row.age),
              gender: row.gender as "Male" | "Female" | "Other",
              study_hours_per_day: parseFloat(row.study_hours_per_day),
              social_media_hours: parseFloat(row.social_media_hours),
              netflix_hours: parseFloat(row.netflix_hours),
              part_time_job: row.part_time_job as "Yes" | "No",
              attendance_percentage: parseFloat(row.attendance_percentage),
              sleep_hours: parseFloat(row.sleep_hours),
              diet_quality: row.diet_quality as "Poor" | "Fair" | "Good",
              exercise_frequency: parseFloat(row.exercise_frequency),
              parental_education_level: row.parental_education_level as "None" | "High School" | "Bachelor" | "Master",
              internet_quality: row.internet_quality as "Poor" | "Average" | "Good",
              mental_health_rating: parseFloat(row.mental_health_rating),
              extracurricular_participation: row.extracurricular_participation as "Yes" | "No",
              exam_score: parseFloat(row.exam_score),
            }));
            console.log('Parsed data:', parsedData.length, 'students');
            setAllStudents(parsedData);
            setIsLoading(false);
          },
          error: (error) => {
            console.error('Parse error:', error);
            setIsLoading(false);
          }
        });
      })
      .catch(error => {
        console.error('Fetch error:', error);
        setIsLoading(false);
      });
  }, []);

  const filteredStudents = useMemo(() => {
    return allStudents.filter(student => {
      return (
        student.age >= filters.ageRange[0] &&
        student.age <= filters.ageRange[1] &&
        filters.genderFilter.includes(student.gender) &&
        student.study_hours_per_day >= filters.studyHoursRange[0] &&
        student.study_hours_per_day <= filters.studyHoursRange[1] &&
        student.social_media_hours >= filters.socialMediaRange[0] &&
        student.social_media_hours <= filters.socialMediaRange[1] &&
        student.attendance_percentage >= filters.attendanceRange[0] &&
        student.attendance_percentage <= filters.attendanceRange[1] &&
        student.sleep_hours >= filters.sleepHoursRange[0] &&
        student.sleep_hours <= filters.sleepHoursRange[1] &&
        filters.dietQuality.includes(student.diet_quality) &&
        student.exercise_frequency >= filters.exerciseRange[0] &&
        student.exercise_frequency <= filters.exerciseRange[1] &&
        filters.parentalEducation.includes(student.parental_education_level) &&
        filters.internetQuality.includes(student.internet_quality) &&
        student.mental_health_rating >= filters.mentalHealthRange[0] &&
        student.mental_health_rating <= filters.mentalHealthRange[1] &&
        filters.partTimeJob.includes(student.part_time_job) &&
        filters.extracurricular.includes(student.extracurricular_participation) &&
        student.exam_score >= filters.examScoreRange[0] &&
        student.exam_score <= filters.examScoreRange[1]
      );
    });
  }, [allStudents, filters]);

  const stats = useMemo(() => {
    if (filteredStudents.length === 0) {
      return {
        avgScore: 0,
        avgStudyHours: 0,
        topPerformers: 0,
      };
    }
    
    const avgScore = filteredStudents.reduce((sum, s) => sum + s.exam_score, 0) / filteredStudents.length;
    const avgStudyHours = filteredStudents.reduce((sum, s) => sum + s.study_hours_per_day, 0) / filteredStudents.length;
    const topPerformers = filteredStudents.filter(s => s.exam_score >= 80).length;
    
    return { avgScore, avgStudyHours, topPerformers };
  }, [filteredStudents]);

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters({ ...filters, ...newFilters });
  };

  const resetFilters = () => {
    setFilters({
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
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8">
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
            <p className="text-lg font-medium">Loading student data...</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader 
        totalStudents={allStudents.length}
        filteredStudents={filteredStudents.length}
        onResetFilters={resetFilters}
      />
      
      <div className="container mx-auto max-w-7xl px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-6">
              <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
            </div>
          </aside>
          
          <main className="lg:col-span-9 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard 
                label="Total Students" 
                value={filteredStudents.length.toLocaleString()} 
                icon={Users}
              />
              <StatCard 
                label="Average Score" 
                value={stats.avgScore.toFixed(1)} 
                icon={GraduationCap}
              />
              <StatCard 
                label="Avg Study Hours" 
                value={stats.avgStudyHours.toFixed(1)} 
                icon={Clock}
              />
              <StatCard 
                label="Top Performers" 
                value={stats.topPerformers} 
                icon={TrendingUp}
              />
            </div>

            <ScatterPlot 
              data={filteredStudents}
              xKey="study_hours_per_day"
              yKey="exam_score"
              xLabel="Study Hours per Day"
              yLabel="Exam Score"
              title="Study Hours vs Exam Score"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BarChart 
                data={filteredStudents}
                title="Performance by Parental Education"
                description="Average exam scores by parental education level"
                groupBy="parental_education_level"
                valueKey="exam_score"
                valueLabel="Exam Score"
              />
              
              <BarChart 
                data={filteredStudents}
                title="Performance by Diet Quality"
                description="Average exam scores by diet quality"
                groupBy="diet_quality"
                valueKey="exam_score"
                valueLabel="Exam Score"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScatterPlot 
                data={filteredStudents}
                xKey="sleep_hours"
                yKey="exam_score"
                xLabel="Sleep Hours"
                yLabel="Exam Score"
                title="Sleep Hours vs Exam Score"
              />
              
              <ScatterPlot 
                data={filteredStudents}
                xKey="social_media_hours"
                yKey="exam_score"
                xLabel="Social Media Hours"
                yLabel="Exam Score"
                title="Social Media Usage vs Exam Score"
              />
            </div>
          </main>
        </div>
      </div>
      
      <footer className="border-t mt-12 py-6 bg-background">
        <div className="container mx-auto max-w-7xl px-6">
          <p className="text-sm text-muted-foreground text-center">
            Data Source: Student Habits and Performance Dataset (1,002 students) | 
            Interactive Visualization Assignment
          </p>
        </div>
      </footer>
    </div>
  );
}
