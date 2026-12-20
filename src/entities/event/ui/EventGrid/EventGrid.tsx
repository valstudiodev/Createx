import './eventGrid.scss';
import EventCardPreview from '../EventCardPreview/EventCardPreview';
import { ButtonBasic } from '@/shared/ui/Button';
import { Event, EventCardVariant } from '../../model/event-types';
import EventCardHorizontal from '../EventCardHorizontal/EventCardHorizontal';
import { useTranslation } from 'react-i18next';
import { EventViewMode } from '@/features/event/event-filter/model/event-filter.types';
import { useRef } from 'react';

interface EventGridProps {
  events: Event[];
  className?: string;
  variant: EventCardVariant;
  viewMode: EventViewMode;
}

function EventGrid({
  events,
  className = '',
  variant,
  viewMode
}: EventGridProps): React.JSX.Element {
  const eventGrid = 'event-grid'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const combinedClasses = [
    eventGrid,
    className,
    `${eventGrid}--${variant}`,
    `${eventGrid}--${viewMode}`
  ].filter(Boolean).join(' ')

  return (
    <div
      ref={elementRef}
      className={combinedClasses}>
      <ul className={`${eventGrid}__list`}>
        {events.map((event, index) => (
          <li
            key={event.id}
            className={`${eventGrid}__item`}
            style={{ '--index': index } as React.CSSProperties}
          >
            {viewMode === 'grid' ? (
              <EventCardPreview
                variant='featured'
                event={event}
                actions={
                  <ButtonBasic
                    type='button'
                    variant='secondary'
                    className='event-card-btn'>
                    {t('buttons.viewMore')}
                  </ButtonBasic>
                }
              />
            ) : (
              <EventCardHorizontal
                variant='featured'
                event={event}
                actions={
                  <ButtonBasic
                    variant='secondary'
                    type='button'
                    className='event-card-btn'
                  >
                    {t('buttons.viewMore')}
                  </ButtonBasic>
                }
              />
            )}

          </li>
        ))}
      </ul>
    </div>
  );
}

export default EventGrid;