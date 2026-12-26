import { Container, Section } from '@/shared/primitives';
import React, { useRef } from 'react';
import AboutStudyingProcessContent from './AboutStudyingProcessContent';
import image from "../assets/about-study-process.png";
import './aboutStydyingProcess.scss';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface AboutStudyingProcessProps {
  className?: string;
}

function AboutStudyingProcess({
  className = ''
}: AboutStudyingProcessProps): React.JSX.Element {
  const aboutStudyingProcess = 'about-studying-process'

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.2,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <Section className={`${aboutStudyingProcess} ${className}`}>
      <Container className={`${aboutStudyingProcess}__container`}>
        <div
          ref={elementRef}
          className={`${aboutStudyingProcess}__inner ${isVisible ? 'visible' : ''}`}>
          <AboutStudyingProcessContent
            className={`${aboutStudyingProcess}__content`}
          />
          <div className={`${aboutStudyingProcess}__image`}>
            <img
              aria-hidden='true'
              src={image} alt="" />
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default AboutStudyingProcess;