import { Container, Section } from '@/shared/primitives';
import './lectureSection.scss';
import Title from '@/shared/ui/Title/Title';
import { useTranslation } from 'react-i18next';
import EventGrid from '@/entities/event/ui/EventGrid/EventGrid';
import ExploreWrap from '../ExploreWrap/ExploreWrap';
import { ButtonBasic } from '@/shared/ui/Button';
import { routeMap } from '@/app/routes/routeMap';
import { useAppSelector } from '@/app/store/hooks';
import { selectLatestEvents, selectLatestEventsError, selectLatestEventsLoading } from '@/entities/event/model/eventSelector';
import { ErrorMessage, WarningMessage } from '@/shared/ui/Messages';
import { SpinnerDefault } from '@/shared/ui';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

function LectureSection(): React.JSX.Element {
  const leactureSection = 'lecture-section'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  const latestEvents = useAppSelector(selectLatestEvents)
  const isLoading = useAppSelector(selectLatestEventsLoading)
  const error = useAppSelector(selectLatestEventsError)

  if (isLoading) {
    return (
      <div className={`${leactureSection}__loading`}>
        <SpinnerDefault size='large' />
      </div>
    )
  }

  if (error) {
    return (
      <ErrorMessage message={error} />
    )
  }

  if (latestEvents.length === 0) {
    return (
      <WarningMessage message='Latest events not found.' />
    )
  }

  return (
    <Section className={leactureSection}>
      <div
        ref={elementRef}
        className={`${leactureSection}__wrapper`}>
        <Container className={`${leactureSection}__container`}>
          <div className={`${leactureSection}__inner ${isVisible ? 'visible' : ''}`}>
            <Title
              variant='centered'
              label={t('labels.ourEvents')}
              className={`${leactureSection}__title`}
            >
              {t('titles.lecturesWorkshops')}
            </Title>
            <EventGrid
              events={latestEvents}
              variant='featured'
              viewMode='list'
            />
            <ExploreWrap
              title={t('labels.doYouWantMore')}
              actions={
                <ButtonBasic
                  type='link'
                  to={routeMap.events.path}
                >
                  {t('buttons.exploreAllEvents')}
                </ButtonBasic>
              }
            />
          </div>
        </Container>
      </div>
    </Section>
  );
}

export default LectureSection;