
export interface CourseProgram {
  id: string;
  image: string;
  category: CourseCategory;
  description: string;
  link: string;
}

export interface CourseCategoryConfig {
  color: string;
  background: string;
}

export const COURSE_CATEGORIES = [
  'marketing',
  'management',
  'hr',
  'design',
  'development',
] as const;

export type CourseCategory =
  (typeof COURSE_CATEGORIES)[number];

export type CourseFilter = 'all' | CourseCategory

export const isCourseCategory = (value: string | null): value is CourseCategory => {
  return COURSE_CATEGORIES.some(
    (category) => category === value
  )
}