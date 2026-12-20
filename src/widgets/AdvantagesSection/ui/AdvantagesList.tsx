import { useRef } from 'react';
import { advantagesData } from '../model/advantages.data';
import AdvantagesItem from './AdvantagesItem';
import './advantagesSection.scss';
interface AdvantagesListProps {
  className?: string;
}

function AdvantagesList({
  className = ''
}: AdvantagesListProps): React.JSX.Element {
  const advantagesList = 'advantages-list'

  const elementRef = useRef<HTMLUListElement>(null)

  return (
    <ul
      ref={elementRef}
      className={`${advantagesList} ${className}`}>
      {advantagesData.map((advantage, index) => (
        <li
          key={advantage.id}
          className={`${advantagesList}__item`}
          style={{ '--index': index } as React.CSSProperties}
        >
          <AdvantagesItem item={advantage} />
        </li>
      ))
      }
    </ul >
  );
}

export default AdvantagesList;