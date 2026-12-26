import { Container, Section } from '@/shared/primitives';
import './courseProgramSection.scss';
import CourseProgramGrid from '../CourseProgramGrid/CourseProgramGrid';
import { Title } from '@/shared/ui';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface CourseProgramSectionProps {
  className?: string;
}

function CourseProgramSection({
  className = ''
}: CourseProgramSectionProps) {

  const courseProgramSection = 'course-program-section'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${courseProgramSection} ${className}`}>
      <Container className={`${courseProgramSection}__container`}>
        <div
          ref={elementRef}
          className={`${courseProgramSection}__inner ${isVisible ? 'visible' : ''}`}>
          <Title
            label={t('labels.ourDirections')}
            variant='centered'
            className={`${courseProgramSection}__heading`}
          >
            {t('titles.teachTitle')}
          </Title>
          <CourseProgramGrid />
        </div>
      </Container>
    </Section>
  );
}

export default CourseProgramSection;