interface SectionProps {
  children: React.ReactNode;
  className?: string;
  ref?: React.Ref<HTMLElement>;
}

function Section({
  children,
  ref,
  className = ''
}: SectionProps): React.JSX.Element {
  return (
    <section
      ref={ref}
      className={` ${className}`.trim()}
    >
      {children}
    </section>
  );
}

export default Section;