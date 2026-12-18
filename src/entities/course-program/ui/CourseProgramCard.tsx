import { Link } from 'react-router';
import './courseProgramCard.scss';
import { CourseProgram } from '../model/course-program.types';
import { MoveRight } from "lucide-react";
import { useTranslation } from 'react-i18next';
import { courseCategoryConfig } from '../data/course-program.data';

interface CourseProgramCardProps {
  courseProgram: CourseProgram;
  className?: string;
}

function CourseProgramCard({
  courseProgram,
  className = ''
}: CourseProgramCardProps) {

  const courseProgramCard = 'course-program-card'

  const categoryStyle = courseCategoryConfig[courseProgram.category]

  const { t } = useTranslation()

  return (
    <article className={`${courseProgramCard} ${className}`}>
      <Link
        to={`/courses?category=${courseProgram.category}`}
        className={`${courseProgramCard}__inner`}
      >
        <div className={`${courseProgramCard}__image`}>
          <img
            src={courseProgram.image}
            alt="" />
        </div>
        <div className={`${courseProgramCard}__body`}>
          <span
            className={`${courseProgramCard}__category`}
            style={{
              '--category-color': categoryStyle.color,
              '--category-bg': categoryStyle.background
            } as React.CSSProperties}
          >
            {courseProgram.category}
          </span>
          <p className={`${courseProgramCard}__description`}>
            {t(courseProgram.description)}
          </p>
          <div className={`${courseProgramCard}__link`}>
            <span className={`${courseProgramCard}__link-label`}>
              {courseProgram.link}
            </span>
            <span className={`${courseProgramCard}__link-icon`}>
              <MoveRight size={20} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default CourseProgramCard;