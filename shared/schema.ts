import { z } from "zod";

export const studentDataSchema = z.object({
  student_id: z.string(),
  age: z.number(),
  gender: z.enum(["Male", "Female", "Other"]),
  study_hours_per_day: z.number(),
  social_media_hours: z.number(),
  netflix_hours: z.number(),
  part_time_job: z.enum(["Yes", "No"]),
  attendance_percentage: z.number(),
  sleep_hours: z.number(),
  diet_quality: z.enum(["Poor", "Fair", "Good"]),
  exercise_frequency: z.number(),
  parental_education_level: z.enum(["None", "High School", "Bachelor", "Master"]),
  internet_quality: z.enum(["Poor", "Average", "Good"]),
  mental_health_rating: z.number(),
  extracurricular_participation: z.enum(["Yes", "No"]),
  exam_score: z.number(),
});

export type StudentData = z.infer<typeof studentDataSchema>;

export interface FilterState {
  ageRange: [number, number];
  genderFilter: string[];
  studyHoursRange: [number, number];
  socialMediaRange: [number, number];
  attendanceRange: [number, number];
  sleepHoursRange: [number, number];
  dietQuality: string[];
  exerciseRange: [number, number];
  parentalEducation: string[];
  internetQuality: string[];
  mentalHealthRange: [number, number];
  partTimeJob: string[];
  extracurricular: string[];
  examScoreRange: [number, number];
}
