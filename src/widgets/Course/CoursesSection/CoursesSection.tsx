import { Container, Section } from '@/shared/primitives';
import './coursesSection.scss';
import CourseGridSquare from '@/entities/course/ui/CourseGridSquare/CourseGridSquare';
import { Title } from '@/shared/ui';
import { useTranslation } from 'react-i18next';
import CoursesFilterToolbar from '@/widgets/Courses/ui/CoursesFilterToolbar';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { selectCourses, selectCoursesError, selectCoursesLoading } from '@/entities/course/model/courseSelector';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fetchCourses } from '@/entities/course/model/courseThunk';
import { CourseFilterCategory } from '@/features/course/course-filter/model/course-filter.types';
import { getCourseCategoryCounts } from '@/features/course/course-filter/lib/getCourseCategoryCounts';
import { useSearchParams } from 'react-router';
import { isCourseCategory } from '@/entities/course-program/model/course-program.types';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface CoursesSectionProps {
  className?: string;
}

function CoursesSection({
  className = ''
}: CoursesSectionProps): React.JSX.Element {
  const coursesSection = 'courses-section';

  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.2,
    rootMargin: '0px 0px 0px 0px'
  })

  const [searchParams, setSearchParams] = useSearchParams();

  const courses = useAppSelector(selectCourses);
  const coursesLoading = useAppSelector(selectCoursesLoading);
  const error = useAppSelector(selectCoursesError);

  const categoryParam = searchParams.get('category');

  const activeCategory: CourseFilterCategory =
    isCourseCategory(categoryParam)
      ? categoryParam
      : 'all';

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  const categoryCounts = useMemo(
    () => getCourseCategoryCounts(courses),
    [courses]
  );

  const filteredCourses = useMemo(() => {
    const searchTerm = searchQuery.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === 'all' ||
        course.category === activeCategory;

      const matchesSearch =
        !searchTerm ||
        course.title.toLowerCase().includes(searchTerm) ||
        course.teacherId.toLowerCase().includes(searchTerm);

      return matchesCategory && matchesSearch;
    });
  }, [courses, activeCategory, searchQuery]);


  const handleFilterChange = useCallback(
    (
      category: CourseFilterCategory,
      search: string
    ): void => {
      const nextParams = new URLSearchParams(searchParams);

      if (category === 'all') {
        nextParams.delete('category');
      } else {
        nextParams.set('category', category);
      }

      setSearchQuery(search);
      setSearchParams(nextParams);
    },
    [searchParams, setSearchParams]
  );

  return (
    <Section className={`${coursesSection} ${className}`}>
      <Container className={`${coursesSection}__container`}>
        <div
          ref={elementRef}
          className={`${coursesSection}__inner ${isVisible ? 'visible' : ''}`}>
          <Title
            label={t('labels.enjoyYourStudying')}
            variant="centered"
            className={`${coursesSection}__title`}
          >
            {t('titles.ourOnlineCourses')}
          </Title>

          <CoursesFilterToolbar
            categoryCount={categoryCounts}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onFilterChange={handleFilterChange}
          />

          <CourseGridSquare
            courses={filteredCourses}
            loading={coursesLoading}
            error={error}
          />
        </div>
      </Container>
    </Section>
  );
}

export default CoursesSection;