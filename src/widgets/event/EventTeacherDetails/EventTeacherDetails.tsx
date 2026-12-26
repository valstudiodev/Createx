import { Container, Section } from '@/shared/primitives';
import './eventTeacherDetails.scss';
import TeacherDetails from '@/entities/teacher/ui/TeacherDetails/TeacherDetails';
import { teachers } from '@/entities/teacher/data/teacher.data';
import { WarningMessage } from '@/shared/ui/Messages';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface EventTeacherDetailsProps {
  teacherId: string;
  className?: string;
}

function EventTeacherDetails({
  teacherId,
  className = ''
}: EventTeacherDetailsProps): React.JSX.Element {
  const eventTeacherDetails = 'event-teacher-details'

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  const teacher = teachers.find(
    (item) => item.id === teacherId
  )

  if (!teacher) {
    return (
      <WarningMessage message='Teacher not found.' />
    )
  }

  return (
    <Section className={`${eventTeacherDetails} ${className}`}>
      <Container
        ref={elementRef}
        className={`${eventTeacherDetails}__container ${isVisible ? 'visible' : ''}`}>
        <TeacherDetails teacher={teacher} />
      </Container>
    </Section>
  );
}

export default EventTeacherDetails;