import { Post } from '@/entities/post/model/post-types';
import './postsList.scss';
import PostCard from '@/entities/post/ui/PostCard/PostCard';

interface PostListProps {
  posts: Post[];
  className?: string;
  renderActions?: (post: Post) => React.ReactElement[]
}

function PostList({
  posts,
  className = ''
}: PostListProps): React.JSX.Element {
  const postList = 'post-list'

  return (
    <ul className={`${postList} ${className}`}>
      {posts.map((post, index) => (
        <li
          key={post.id}
          className={`${postList}__item`}
          style={{ '--index': index } as React.CSSProperties}
        >
          <PostCard post={post} />
        </li>

      ))}
    </ul>
  );
}

export default PostList;