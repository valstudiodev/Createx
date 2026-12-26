import CourseContent from '@/entities/course/ui/CourseContent/CourseContent';
import './courseAboutWrap.scss';
import CourseInfoCard from '@/entities/course/ui/CourseInfoCard/CourseInfoCard';
import { CourseFullDetails } from '@/entities/course/model/course.types';
import { Container, Section } from '@/shared/primitives';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface CourseAboutWrapProps {
  course: CourseFullDetails,
  className?: string
}

function CourseAboutWrap({
  course,
  className = ''
}: CourseAboutWrapProps): React.JSX.Element {
  const courseAboutWrap = 'course-about-wrap'

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${courseAboutWrap} ${className}`}>
      <Container className={`${courseAboutWrap}__container `}>
        <div
          ref={elementRef}
          className={`${courseAboutWrap}__inner ${isVisible ? 'visible' : ''}`}>
          <CourseContent
            className={`${courseAboutWrap}__content`}
            course={course} />
          <CourseInfoCard
            className={`${courseAboutWrap}__info-card`}
            course={course} />
        </div>
      </Container>
    </Section>
  );
}

export default CourseAboutWrap;