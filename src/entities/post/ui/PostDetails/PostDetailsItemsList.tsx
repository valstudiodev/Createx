import { useTranslation } from 'react-i18next';
import { PostDetailsInterface } from '../../model/post-types';
import './postDetails.scss';

interface PostDetailsItemsListProps {
  post: PostDetailsInterface,
  className?: string;

}

function PostDetailsItemsList({
  post,
  className = ''
}: PostDetailsItemsListProps): React.JSX.Element {
  const postDetailsItemsList = 'post-details-items-list'

  const { t } = useTranslation()

  return (
    <div className={`${postDetailsItemsList} ${className}`}>
      <p className={`${postDetailsItemsList}__text`}>
        {t('postDetails.listDescription')}
      </p>
      <ul className={`${postDetailsItemsList}__list`}>
        {post.list.map((item, index) => (
          <li
            key={index}
            className={`${postDetailsItemsList}__item`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostDetailsItemsList;