import { Container, Section } from '@/shared/primitives';
import './aboutSection.scss';
import AboutSectionContent from './AboutSectionContent';
import aboutSectionImage from "../assets/about-section-img.jpg";
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

function AboutSection(): React.JSX.Element {
  const aboutSection = 'about-section'

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.2,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={aboutSection}>
      <Container className={`${aboutSection}__container`}>
        <div
          ref={elementRef}
          className={`${aboutSection}__inner  ${isVisible ? 'visible' : ''}`}>
          <div
            className={`${aboutSection}__image ${isVisible ? 'visible' : ''}`}>
            <img
              aria-hidden='true'
              src={aboutSectionImage} alt="" />
          </div>
          <AboutSectionContent
            className={`${aboutSection}__content  ${isVisible ? 'visible' : ''}`} />
        </div>
      </Container>
    </Section>
  );
}

export default AboutSection;