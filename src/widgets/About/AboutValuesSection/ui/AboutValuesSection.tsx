import { Container, Section } from '@/shared/primitives';
import './aboutValuesSection.scss';
import ValuesItemsList from './ValuesItemsList';
import { Title } from '@/shared/ui';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface AboutValuesSectionProps {
  className?: string;
}

function AboutValuesSection({
  className = ''
}: AboutValuesSectionProps): React.JSX.Element {
  const aboutValuesSection = 'about-values-section'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${aboutValuesSection} ${className}`}>
      <Container className={`${aboutValuesSection}__container`}>
        <div
          ref={elementRef}
          className={`${aboutValuesSection}__inner ${isVisible ? 'visible' : ''}`}>
          <Title
            label={t('labels.weAlwaysStandFor')}
            variant='centered'
            className={`${aboutValuesSection}__title`}
          >
            {t('titles.ourCoreValues')}
          </Title>
          <ValuesItemsList />
        </div>
      </Container>
    </Section>
  );
}

export default AboutValuesSection;