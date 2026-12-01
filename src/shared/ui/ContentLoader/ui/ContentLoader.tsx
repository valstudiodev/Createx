import './contentLoader.scss';

interface PageLoaderProps {
  className?: string;
  overlay?: boolean;
}

function ContentLoader({
  className = '',
  overlay = false,
}: PageLoaderProps): React.JSX.Element {
  const pageLoader = 'page-loader'

  const loaderClass = [
    'page-loader',
    overlay && 'page-loader--overlay',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={loaderClass}>
      <div
        className={`${pageLoader}__progress`}
        role="progressbar"
        aria-label="Page loading"
      >
        <div className={`${pageLoader}__bar`} />
      </div>

      <p className={`${pageLoader}__text`}>Loading...</p>
    </div>
  );
}

export default ContentLoader;