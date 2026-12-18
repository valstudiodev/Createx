// import { Search } from '@/shared/ui';
import './postAside.scss';
import PostAuthorWrap from './PostAuthor/PostAuthorWrap';
import { Teacher } from '@/entities/teacher/model/teacher.types';
import TrendingPostsListWrap from './TrendingPostsList/TrendingPostsListWrap';
import { Post } from '@/entities/post/model/post-types';
import TagItemsWrap from './TagItems/TagItemsWrap';
import { Search } from '@/shared/ui';

interface PostAsideProps {
  searchValue: string;
  onSearchChange: (value: string) => void;

  author: Teacher | undefined;
  posts: Post[];
  className?: string;
}

function PostAside({
  searchValue,
  onSearchChange,
  author,
  posts,
  className = ''
}: PostAsideProps): React.JSX.Element {
  const postAside = 'post-aside'

  return (
    <aside className={`${postAside} ${className}`}>
      <Search
        value={searchValue}
        onChange={onSearchChange}
        className={`${postAside}__search`}
      />

      <PostAuthorWrap
        className={`${postAside}__author`}
        author={author} />

      <TrendingPostsListWrap
        className={`${postAside}__posts`}
        posts={posts} />

      <TagItemsWrap />
    </aside>
  );
}

export default PostAside;