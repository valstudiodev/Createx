import { Container, Section } from '@/shared/primitives';
import './teacherDetailsSection.scss';
import TeacherDetails from '@/entities/teacher/ui/TeacherDetails/TeacherDetails';
import { teachers } from '@/entities/teacher/data/teacher.data';
import { WarningMessage } from '@/shared/ui/Messages';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface TeacherDetailsSectionProps {
  teacherId: string;
  className?: string;
}

function TeacherDetailsCourse({
  teacherId,
  className = ''
}: TeacherDetailsSectionProps): React.JSX.Element {
  const teacherDetailsSection = 'teacher-details-section'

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
    <Section className={`${teacherDetailsSection} ${className}`}>
      <Container className={`${teacherDetailsSection}__container`}>
        <div
          ref={elementRef}
          className={`${teacherDetailsSection}__inner ${isVisible ? 'visible' : ''}`}>
          <TeacherDetails teacher={teacher} />
        </div>
      </Container>
    </Section>
  );
}

export default TeacherDetailsCourse;