import { useTranslation } from 'react-i18next';
import { FormSectionProps } from '../model/formSection.types';
import './formSection.scss';
import { formSectionConfig } from '../config/formSection.config';
import { SubmitForm } from '@/features';
import Title from '@/shared/ui/Title/Title';
import { Container } from '@/shared/primitives';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

function FormSection({
  type,
  className = ''
}: FormSectionProps): React.JSX.Element {
  const formSection = 'form-section'

  const stylesCombined = [
    formSection,
    className,
    `${formSection}--${type}`
  ].filter(Boolean).join(' ')

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.3,
    rootMargin: '0px 0px 0px 0px'
  })

  const { title, label, image } = formSectionConfig[type]

  return (
    <section className={stylesCombined}>
      <Container
        ref={elementRef}
        className={`${formSection}__container ${isVisible ? 'visible' : ''}`}>
        <div className={`${formSection}__body`}>
          <div className={`${formSection}__header`}>
            <Title
              label={t(label)}
              variant='left'
              className={`${formSection}__title`}
            >
              {t(title)}
            </Title>
          </div>
          <SubmitForm type={type} />
        </div>
        <div className={`${formSection}__image`}>
          <img src={image} alt="" />
        </div>
      </Container>

    </section>
  );
}

export default FormSection;