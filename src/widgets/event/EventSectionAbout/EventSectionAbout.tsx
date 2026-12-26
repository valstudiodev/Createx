import { EventFullDetails } from '@/entities/event/model/event-types';
import './styles.scss';
import EventAboutContent from '@/entities/event/ui/EventAboutContent/EventAboutContent';
import EventInfoCard from '@/entities/event/ui/EventInfoCard/EventInfoCard';
import { Link } from 'react-router';
import { ButtonBasic } from '@/shared/ui/Button';
import { useTranslation } from 'react-i18next';
import { Container, Section } from '@/shared/primitives';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

function EventSectionAbout({
  event
}: { event: EventFullDetails }): React.JSX.Element {
  const eventSectionAbout = 'event-section-about'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={eventSectionAbout}>
      <Container
        ref={elementRef}
        className={`${eventSectionAbout}__container ${isVisible ? 'visible' : ''}`}>
        <EventAboutContent
          className={`${eventSectionAbout}__content`}
          event={event} />
        <EventInfoCard
          className={`${eventSectionAbout}__info-card`}
          event={event}
          actions={[
            <Link
              key='facebook'
              className={`${eventSectionAbout}__link`}
              to='/'>
              event on facebook
            </Link>,
            <ButtonBasic
              key="join"
              className={`${eventSectionAbout}__btn`}
            >
              {t('buttons.joinEvent')}
            </ButtonBasic>
          ]}
        />
      </Container>
    </Section>
  );
}

export default EventSectionAbout;