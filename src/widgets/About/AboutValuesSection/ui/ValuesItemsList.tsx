import { valuesItems } from '../data/aboutValues.data';
import './aboutValuesSection.scss';
import ValueItem from './ValueItem';

interface ValuesItemsListProps {
  className?: string;
}

function ValuesItemsList({
  className = ''
}: ValuesItemsListProps): React.JSX.Element {
  const valueItemsList = 'value-items-list'

  return (
    <ul className={`${valueItemsList} ${className}`}>
      {valuesItems.map((item, index) => (
        <li
          key={item.id}
          className={`${valueItemsList}__item`}
          style={{ '--index': index } as React.CSSProperties}
        >
          <ValueItem item={item} />
        </li>
      ))}
    </ul>
  );
}

export default ValuesItemsList;