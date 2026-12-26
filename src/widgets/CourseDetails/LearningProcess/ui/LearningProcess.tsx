import { Container, Section } from '@/shared/primitives';
import './learningProcess.scss';
import { Title } from '@/shared/ui';
import { useTranslation } from 'react-i18next';
import LearningProcessList from './LearningProcessList';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface LearningProcessProps {
  className?: string;
}

function LearningProcess({
  className = ''
}: LearningProcessProps) {
  const learningProcess = 'learning-process'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.2,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${learningProcess} ${className}`}>
      <Container className={`${learningProcess}__container`}>
        <div
          ref={elementRef}
          className={`${learningProcess}__inner ${isVisible ? 'visible' : ''}`}>
          <Title
            label={t('labels.mainSteps')}
            variant='centered'
            className={`${learningProcess}__title`}
          >
            {t('titles.onlineLearningProcess')}
          </Title>
          <LearningProcessList />
        </div>
      </Container>
    </Section>
  );
}

export default LearningProcess;