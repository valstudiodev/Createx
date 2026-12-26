import { useRef } from 'react';
import { itemsInfo } from '../data/about-info.data';
import './aboutInfoSection.scss';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface ItemsInfoListProps {
  className?: string;
}

function ItemsInfoList({
  className = ''
}: ItemsInfoListProps): React.JSX.Element {
  const itemsInfoList = 'items-info-list'

  const elementRef = useRef<HTMLUListElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <ul
      ref={elementRef}
      className={`${itemsInfoList} ${className} ${isVisible ? 'visible' : ''}`}>
      {itemsInfo.map((item, index) => (
        <li
          key={item.id}
          className={`${itemsInfoList}__item`}
          style={{ '--index': index } as React.CSSProperties}
        >
          <div className={`${itemsInfoList}__card`}>
            <span className={`${itemsInfoList}__amount`}>
              {item.amount}
            </span>
            <span className={`${itemsInfoList}__label`}>
              {item.label}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ItemsInfoList;