import { Container, Section } from '@/shared/primitives';
import './discountSection.scss';
import CourseRegistrationForm from '@/features/course-registration/ui/CourseRegistrationForm/CourseRegistrationForm';
import DiscountInfo from './ui/DiscountInfo/DiscountInfo';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface DiscountSectionProps {
  courseId: string;
  className?: string;
}

function DiscountSection({
  courseId,
  className = ''
}: DiscountSectionProps): React.JSX.Element {
  const discountSection = 'discount-section'

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${discountSection} ${className}`}>
      <Container className={`${discountSection}__container`}>
        <div
          ref={elementRef}
          className={`${discountSection}__inner ${isVisible ? 'visible' : ''}`}>
          <DiscountInfo />
          <CourseRegistrationForm courseId={courseId} />
        </div>
      </Container>
    </Section>
  );
}

export default DiscountSection;