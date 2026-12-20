import Icon from '@/shared/ui/Icon/Icon';
import { aboutFeaturesData } from '../model/aboutSection.data';
import './aboutSection.scss'
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface AboutContentListProps {
  className?: string;
}

function AboutContentList({
  className = ''
}: AboutContentListProps): React.JSX.Element {
  const aboutContentList = 'about-content-list'

  const elementRef = useRef<HTMLUListElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.2,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <ul
      ref={elementRef}
      className={`${aboutContentList} ${className} ${isVisible ? 'visible' : ''}`}>
      {aboutFeaturesData.map((item, index) => (
        <div
          key={item.id}
          className={`${aboutContentList}__wrap`}
          style={{ '--index': index } as React.CSSProperties}
        >
          <Icon
            name='icon'
            className={`${aboutContentList}__icon ${aboutContentList}__icon--icon-circle-check-big`}
          />
          <li
            className={`${aboutContentList}__item`}
          >
            <p className={`${aboutContentList}__title`}>
              {item.title}
            </p>
          </li>
        </div>
      ))}
    </ul>
  );
}

export default AboutContentList;