import { Container, Section } from '@/shared/primitives';
import './benefitSection.scss';
import { useTranslation } from 'react-i18next';
import { Title } from '@/shared/ui';
import { courseBenefit } from '../data/benefitSection.data';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface BenefitSectionProps {
  className?: string;
}

function BenefitSection({
  className = ''
}: BenefitSectionProps): React.JSX.Element {
  const benefitSection = 'benefit-section'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${benefitSection} ${className}`}>
      <Container className={`${benefitSection}__container`}>
        <div
          ref={elementRef}
          className={`${benefitSection}__inner ${isVisible ? 'visible' : ''}`}>
          <div className={`${benefitSection}__headline`}>
            <Title
              label={t('labels.forWhom')}
              className={`${benefitSection}__title`}
            >
              {t('titles.whoWillBenefit')}
            </Title>
          </div>
          <ul className={`${benefitSection}__list`}>
            {courseBenefit.map(({ id, icon, translationKey }, index) => (
              <li
                key={id}
                className={`${benefitSection}__item`}
                style={{ '--index': index } as React.CSSProperties}
              >
                <span
                  aria-hidden='true'
                  className={`${benefitSection}__icon ${benefitSection}__icon${icon}`}></span>
                <p className={`${benefitSection}__text`}>
                  {t(`courseBenefits.${translationKey}.description`)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

export default BenefitSection;