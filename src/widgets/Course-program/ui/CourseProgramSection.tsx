import { Container, Section } from '@/shared/primitives';
import './courseProgramSection.scss';
import CourseProgramGrid from '../CourseProgramGrid/CourseProgramGrid';
import { Title } from '@/shared/ui';
import { useTranslation } from 'react-i18next';

interface CourseProgramSectionProps {
  className?: string;
}

function CourseProgramSection({
  className = ''
}: CourseProgramSectionProps) {

  const courseProgramSection = 'course-program-section'

  const { t } = useTranslation()

  return (
    <Section className={`${courseProgramSection} ${className}`}>
      <Container className={`${courseProgramSection}__container`}>
        <Title
          label={t('labels.ourDirections')}
          variant='centered'
          className={`${courseProgramSection}__heading`}
        >
          {t('titles.teachTitle')}
        </Title>
        <CourseProgramGrid />
      </Container>
    </Section>
  );
}

export default CourseProgramSection;