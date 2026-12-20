import { Container, Section } from '@/shared/primitives';
import './latestPosts.scss';
import PostList from '@/widgets/PostListCategory/ui/PostsList';
import { selectLatestPosts, selectLatestPostsError, selectLatestPostsLoading } from '@/entities/post/model/postSelector';
import { useAppSelector } from '@/app/store/hooks';
import Headline from '@/shared/ui/Headline/Headline';
import { ButtonBasic } from '@/shared/ui/Button';
import { routeMap } from '@/app/routes/routeMap';
import { useTranslation } from 'react-i18next';
import { SpinnerDefault } from '@/shared/ui';
import { ErrorMessage, WarningMessage } from '@/shared/ui/Messages';
import { useRef } from 'react';
import useScrollAnimation from '@/shared/hooks/useScrollAnimation/useScrollAnimation';

interface LatestPostsProps {
  className?: string;
}

function LatestPosts({
  className = ''
}: LatestPostsProps): React.JSX.Element {
  const clLatestPosts = 'latest-posts'

  const { t } = useTranslation()

  const elementRef = useRef<HTMLDivElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.2,
    rootMargin: '0px 0px 0px 0px'
  })

  const latestPosts = useAppSelector(selectLatestPosts)
  const isLoading = useAppSelector(selectLatestPostsLoading)
  const error = useAppSelector(selectLatestPostsError)

  if (isLoading) {
    return (
      <div className={`${clLatestPosts}__loading`}>
        <SpinnerDefault size='large' />
      </div>
    )
  }

  if (error) {
    return (
      <ErrorMessage message={error} />
    )
  }

  if (latestPosts.length === 0) {
    return (
      <WarningMessage message='Latest posts sre not found.' />
    )
  }

  return (
    <Section className={`${clLatestPosts} ${className}`}>
      <Container className={`${clLatestPosts}__container`}>
        <div
          ref={elementRef}
          className={`${clLatestPosts}__inner ${isVisible ? 'visible' : ''}`}>
          <Headline
            className={`${clLatestPosts}__headline`}
            title={t('titles.latestPosts')} label={t('labels.ourBlog')}>
            <ButtonBasic
              type='link'
              to={routeMap.blog.path}
              className={`${clLatestPosts}__btn`}
            >
              {t('buttons.goToBlock')}
            </ButtonBasic>
          </Headline>
          <PostList posts={latestPosts} />
        </div>
      </Container>
    </Section>
  );
}

export default LatestPosts;