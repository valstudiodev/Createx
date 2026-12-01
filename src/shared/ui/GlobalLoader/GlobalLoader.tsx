import './globalLoader.scss';
interface GlobalLoaderProps {
  className?: string;
}

function GlobalLoader({
  className = '',
}: GlobalLoaderProps): React.JSX.Element {
  return (
    <div className={`global-loader ${className}`}>
      <div
        className="global-loader__spinner"
        role="status"
        aria-label="Application loading"
      />
      <p className="global-loader__text">Loading...</p>
    </div>
  );
}

export default GlobalLoader;
