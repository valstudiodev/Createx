import { CourseCategory } from "@/entities/course/model/course.types";
import { CourseCategoryConfig, CourseProgram } from "../model/course-program.types";
import image01 from "../assets/img/image01.jpg";
import image02 from "../assets/img/image02.jpg";
import image03 from "../assets/img/image03.jpg";
import image04 from "../assets/img/image04.jpg";
import image05 from "../assets/img/image05.jpg";

export const coursePrograms: CourseProgram[] = [
  {
    id: 'marketing',
    image: image01,
    category: 'marketing',
    description: 'whatWeTeach.programs.marketing.description',
    link: 'check courses',
  },
  {
    id: 'management',
    image: image02,
    category: 'management',
    description: 'whatWeTeach.programs.management.description',
    link: 'check courses',
  },
  {
    id: 'hr',
    image: image03,
    category: 'hr',
    description: 'whatWeTeach.programs.hr.description',
    link: 'check courses',
  },
  {
    id: 'design',
    image: image04,
    category: 'design',
    description: 'whatWeTeach.programs.design.description',
    link: 'check courses',
  },
  {
    id: 'development',
    image: image05,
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