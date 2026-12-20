import { Container, Section } from '@/shared/primitives';
import './advantagesSection.scss';
import Title from '@/shared/ui/Title/Title';
import { useTranslation } from 'react-i18next';
import AdvantagesList from './AdvantagesList';
import AdvantagesContent from './AdvantagesContent';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface AdvantagesSectionProps {
  className?: string;
}

function AdvantagesSection({
  className = ''
}: AdvantagesSectionProps): React.JSX.Element {
  const advantagesSection = 'advantages-section'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${advantagesSection} ${className}`}>
      <Container className={`${advantagesSection}__container`}>
        <div
          ref={elementRef}
          className={`${advantagesSection}__inner ${isVisible ? 'visible' : ''}`}>
          <Title
            label={t('labels.ourBenefits')}
            variant='centered'
            className={`${advantagesSection}__title`}
          >
            {t('titles.howWeDoIt')}
          </Title>
          <AdvantagesList />
          <AdvantagesContent />
        </div>
      </Container>
    </Section>
  );
}

export default AdvantagesSection;