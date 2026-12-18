import { CourseCategory } from "@/entities/course/model/course.types";
import { CourseCategoryConfig, CourseProgram } from "../model/course-program.types";

export const coursePrograms: CourseProgram[] = [
  {
    id: 'marketing',
    image: '/images/course-program/image01.jpg',
    category: 'marketing',
    description: 'whatWeTeach.programs.marketing.description',
    link: 'check courses',
  },
  {
    id: 'management',
    image: '/images/course-program/image02.jpg',
    category: 'management',
    description: 'whatWeTeach.programs.management.description',
    link: 'check courses',
  },
  {
    id: 'hr',
    image: '/images/course-program/image03.jpg',
    category: 'hr',
    description: 'whatWeTeach.programs.hr.description',
    link: 'check courses',
  },
  {
    id: 'design',
    image: '/images/course-program/image04.jpg',
    category: 'design',
    description: 'whatWeTeach.programs.design.description',
    link: 'check courses',
  },
  {
    id: 'development',
    image: '/images/course-program/image05.jpg',
    category: 'development',
    description: 'whatWeTeach.programs.development.description',
    link: 'check courses',
  }
];

export const courseCategoryConfig: Record<
  CourseCategory,
  CourseCategoryConfig
> = {
  marketing: {
    color: '#FFF',
    background: '#03CEA4',
  },
  management: {
    color: '#FFF',
    background: '#5A87FC',
  },
  hr: {
    color: '#FFF',
    background: '#F89828',
  },
  design: {
    color: '#FFF',
    background: '#F52F6E',
  },
  development: {
    color: '#FFF',
    background: '#7772F1',
  },
};