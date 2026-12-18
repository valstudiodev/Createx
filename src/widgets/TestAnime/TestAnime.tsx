import { useEffect, useRef } from 'react';
import './testAnime.scss';
import useScrollAnimation from '../../shared/hooks/useScrollAnimation/useScrollAnimation';

function TestAnime(): React.JSX.Element {
  const testAnime = 'test-anime'

  const items = 'items'

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.5,
    rootMargin: '0px 0px 0px 0px'
  })

  const cards = ['Item 1', 'Item 2', 'Item 3', 'Item 4']

  // useEffect(() => {
  //   console.log('Element visible:', isVisible)
  // }, [isVisible])

  return (
    // <div
    //   ref={elementRef}
    //   className={`${testAnime} ${isVisible ? 'visible' : ''}`}>
    //   {String(isVisible)}
    // </div>

    <div
      ref={elementRef}
      className={`${items} ${isVisible ? 'visible' : ''}`}
    >
      {cards.map((item, index) => (
        <div
          key={index}
          style={{ '--index': index } as React.CSSProperties}
          className={`${items}__item`}>{item}</div>
      ))}

    </div>
  );
}

export default TestAnime;