import { useTranslation } from 'react-i18next';
import './styles.scss';

interface CourseProgramPlaceholderProps {
  className?: string;
}

function CourseProgramPlaceholder({
  className = ''
}: CourseProgramPlaceholderProps) {

  const courseProgramPlaceholder = 'course-program-placeholder'

  const { t } = useTranslation()

  return (
    <article className={`${courseProgramPlaceholder} ${className}`}>
      <h3 className={`${courseProgramPlaceholder}__title`}>
        {t('titles.comingSoon')}
      </h3>
    </article>
  );
}

export default CourseProgramPlaceholder;