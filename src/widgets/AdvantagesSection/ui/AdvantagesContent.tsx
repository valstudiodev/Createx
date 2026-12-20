import './advantagesSection.scss';
import advantageImage from "../assets/advantage-content-img.png";
import { advantageContent } from '../model/advantages.data';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface AdvantagesContentProps {
  className?: string;
}

function AdvantagesContent({
  className = ''
}: AdvantagesContentProps): React.JSX.Element {
  const advantagesContent = 'advantages-content'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  const content = advantageContent

  return (
    <div
      ref={elementRef}
      className={`${advantagesContent} ${className}`}>
      <div className={`${advantagesContent}__body ${isVisible ? 'visible' : ''}`}>
        <h2 className={`${advantagesContent}__title`}>
          {t(content.title)}
        </h2>
        <p className={`${advantagesContent}__text`}>
          {content.text}
        </p>
      </div>
      <div className={`${advantagesContent}__image ${isVisible ? 'visible' : ''}`}>
        <img src={advantageImage} alt="" />
      </div>
    </div>
  );
}

export default AdvantagesContent;