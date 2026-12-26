import { coursePrograms } from '@/entities/course-program/data/course-program.data';
import './courseProgramGrid.scss';
import { CourseProgramCard } from '@/entities/course-program';
import CourseProgramPlaceholder from '../CourseProgramPlaceholder/CourseProgramPlaceholder';

interface CourseProgramGridProps {
  className?: string;
}

function CourseProgramGrid({
  className = ''
}: CourseProgramGridProps) {

  const courseProgramGrid = 'course-program-grid'

  return (
    <ul className={`${courseProgramGrid} ${className}`}>
      {coursePrograms.map((course, index) => (
        <li
          key={course.id}
          className={`${courseProgramGrid}__item`}
          style={{ '--index': index } as React.CSSProperties}
        >
          <CourseProgramCard courseProgram={course} />
        </li>
      ))}

      <CourseProgramPlaceholder
        className={`${courseProgramGrid}__placeholder`}
      />
    </ul>
  );
}

export default CourseProgramGrid;