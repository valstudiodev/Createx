import { Container, Section } from '@/shared/primitives';
import './aboutCompanySection.scss';
import { Title } from '@/shared/ui';
import { useTranslation } from 'react-i18next';
import AboutCompanyList from './AboutCompanyList';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface AboutCompanySectionProps {
  className?: string;
}

function AboutCompanySection({
  className = ''
}: AboutCompanySectionProps): React.JSX.Element {
  const aboutCompanySection = 'about-company-section'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${aboutCompanySection} ${className}`}>
      <Container className={`${aboutCompanySection}__container`}>
        <div
          ref={elementRef}
          className={`${aboutCompanySection}__inner ${isVisible ? 'visible' : ''}`}>
          <Title
            label={t('labels.bestTutors')}
            variant='centered'
            className={`${aboutCompanySection}__title`}
          >
            {t('titles.meetOurTeam')}
          </Title>
          <AboutCompanyList />
        </div>
      </Container>
    </Section>
  );
}

export default AboutCompanySection;