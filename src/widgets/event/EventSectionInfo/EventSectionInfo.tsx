import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';
import './eventSectionInfo.scss';
import { EventFullDetails } from '@/entities/event/model/event-types';
import { Container, Section } from '@/shared/primitives';
import { Title } from '@/shared/ui';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

function EventSectionInfo({
  event
}: { event: EventFullDetails }): React.JSX.Element {
  const eventSectionInfo = 'event-section-info'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={eventSectionInfo}>
      <Container
        ref={elementRef}
        className={`${eventSectionInfo}__container ${isVisible ? 'visible' : ''}`}>
        <div className={`${eventSectionInfo}__content`}>
          <Title
            label={t('labels.forWhom')}
            className={`${eventSectionInfo}__title`}
          >
            {t('titles.whoWillBenefitFromEvent')}
          </Title>
        </div>
        <div className={`${eventSectionInfo}__items`}>
          <ul className={`${eventSectionInfo}__list`}>
            {event.details.information?.map((item, index) => (
              <li
                key={index}
                className={`${eventSectionInfo}__item`}
                style={{ '--index': index } as React.CSSProperties}
              >
                <span
                  aria-hidden='true'
                  className={`${eventSectionInfo}__icon ${eventSectionInfo}__icon--icon-circle-check-big`}></span>
                <p className={`${eventSectionInfo}__text`}>{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

export default EventSectionInfo;