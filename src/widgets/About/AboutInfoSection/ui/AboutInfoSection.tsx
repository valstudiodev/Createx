import { Container, Section } from '@/shared/primitives';
import './aboutInfoSection.scss';
import aboutInfoImg from "../assets/img/about-info-img.jpg";
import ItemsInfoList from './ItemsInfoList';
import WatchVideoButton from './WatchWideoButton';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface AboutInfoSectionProps {
  className?: string;
}

function AboutInfoSection({
  className = ''
}: AboutInfoSectionProps): React.JSX.Element {
  const aboutInfoSection = 'about-info-section'

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${aboutInfoSection} ${className}`}>
      <Container className={`${aboutInfoSection}__container`}>
        <div
          className={`${aboutInfoSection}__inner`}>
          <div
            ref={elementRef}
            className={`${aboutInfoSection}__image ${isVisible ? 'visible' : ''}`}>
            <WatchVideoButton />
            <img src={aboutInfoImg} alt="" />
          </div>
          <ItemsInfoList
            className={`${aboutInfoSection}__info`}
          />
        </div>
      </Container>
    </Section>
  );
}

export default AboutInfoSection;