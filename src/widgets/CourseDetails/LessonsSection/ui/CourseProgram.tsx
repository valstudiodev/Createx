import { Container, Section } from '@/shared/primitives';
import './courseProgram.scss';
import courseImage from "../assets/course-programm-imag.png";
import { Title } from '@/shared/ui';
import { useTranslation } from 'react-i18next';
import { Accordion } from '@/shared/ui/Accordion';
import { AccordionItem } from '@/entities/event/model/event-types';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface CourseProgramProps {
  items: AccordionItem[];
  className?: string;
}

function CourseProgram({
  items,
  className = ''
}: CourseProgramProps): React.JSX.Element {
  const courseProgram = 'course-program'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${courseProgram} ${className}`}>
      <Container
        ref={elementRef}
        className={`${courseProgram}__container ${isVisible ? 'visible' : ''}`}>
        <div className={`${courseProgram}__content`}>
          <Title
            label={t('labels.courseProgram')}
            className={`${courseProgram}__title`}
          >
            {t('titles.whatWillYouLearn')}
          </Title>
          <Accordion
            items={items}
            itemLabel='Lesson'
            className={`${courseProgram}__accordion`}
          />
        </div>
        <div className={`${courseProgram}__image`}>
          <img src={courseImage} alt="" />
        </div>
      </Container>
    </Section>
  );
}

export default CourseProgram;