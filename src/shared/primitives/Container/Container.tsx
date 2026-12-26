interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  maxWidth?: number | string;
  ref?: React.Ref<HTMLDivElement>;
}

function Container({
  // maxWidth = 1230,
  className = '',
  children,
  ref,
  ...props
}: ContainerProps): React.JSX.Element {
  return (
    <div
      {...props}
      ref={ref}
      className={`${className}`}
      style={{ ...props.style }}
    >
      {children}
    </div>
  );
}

export default Container;