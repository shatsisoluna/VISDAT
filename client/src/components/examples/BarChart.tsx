import BarChart from '../BarChart';
import { StudentData } from '@shared/schema';

export default function BarChartExample() {
  const mockData: StudentData[] = [
    { student_id: "S1001", age: 20, gender: "Female", study_hours_per_day: 6.9, social_media_hours: 2.8, netflix_hours: 2.3, part_time_job: "No", attendance_percentage: 97.3, sleep_hours: 4.6, diet_quality: "Good", exercise_frequency: 6, parental_education_level: "High School", internet_quality: "Average", mental_health_rating: 8, extracurricular_participation: "No", exam_score: 100.0 },
    { student_id: "S1005", age: 24, gender: "Male", study_hours_per_day: 7.2, social_media_hours: 1.3, netflix_hours: 0.0, part_time_job: "No", attendance_percentage: 82.9, sleep_hours: 7.4, diet_quality: "Fair", exercise_frequency: 1, parental_education_level: "Master", internet_quality: "Average", mental_health_rating: 4, extracurricular_participation: "No", exam_score: 100.0 },
    { student_id: "S1021", age: 21, gender: "Male", study_hours_per_day: 5.6, social_media_hours: 2.1, netflix_hours: 2.4, part_time_job: "No", attendance_percentage: 95.6, sleep_hours: 7.2, diet_quality: "Fair", exercise_frequency: 1, parental_education_level: "High School", internet_quality: "Good", mental_health_rating: 3, extracurricular_participation: "No", exam_score: 82.5 },
    { student_id: "S1002", age: 21, gender: "Male", study_hours_per_day: 1.4, social_media_hours: 3.1, netflix_hours: 1.3, part_time_job: "No", attendance_percentage: 94.8, sleep_hours: 8.0, diet_quality: "Poor", exercise_frequency: 1, parental_education_level: "High School", internet_quality: "Poor", mental_health_rating: 1, extracurricular_participation: "No", exam_score: 34.3 },
    { student_id: "S1003", age: 23, gender: "Female", study_hours_per_day: 1.0, social_media_hours: 3.9, netflix_hours: 1.0, part_time_job: "No", attendance_percentage: 71.0, sleep_hours: 9.2, diet_quality: "Poor", exercise_frequency: 4, parental_education_level: "Master", internet_quality: "Good", mental_health_rating: 1, extracurricular_participation: "Yes", exam_score: 26.8 },
    { student_id: "S1004", age: 19, gender: "Female", study_hours_per_day: 5.0, social_media_hours: 4.4, netflix_hours: 0.5, part_time_job: "No", attendance_percentage: 90.9, sleep_hours: 4.9, diet_quality: "Fair", exercise_frequency: 3, parental_education_level: "Master", internet_quality: "Good", mental_health_rating: 1, extracurricular_participation: "No", exam_score: 66.4 },
    { student_id: "S1006", age: 21, gender: "Female", study_hours_per_day: 5.6, social_media_hours: 1.5, netflix_hours: 1.4, part_time_job: "Yes", attendance_percentage: 85.8, sleep_hours: 6.5, diet_quality: "Good", exercise_frequency: 2, parental_education_level: "Master", internet_quality: "Poor", mental_health_rating: 4, extracurricular_participation: "No", exam_score: 89.8 },
    { student_id: "S1007", age: 21, gender: "Female", study_hours_per_day: 4.3, social_media_hours: 1.0, netflix_hours: 2.0, part_time_job: "Yes", attendance_percentage: 77.7, sleep_hours: 4.6, diet_quality: "Fair", exercise_frequency: 0, parental_education_level: "Bachelor", internet_quality: "Average", mental_health_rating: 8, extracurricular_participation: "No", exam_score: 72.6 },
  ];

  return (
    <div className="p-6">
      <BarChart 
        data={mockData}
        title="Performance by Parental Education"
        description="Average exam scores grouped by parental education level"
        groupBy="parental_education_level"
        valueKey="exam_score"
        valueLabel="Exam Score"
      />
    </div>
  );
}
