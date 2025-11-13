import type { NewsModel } from '../../models';

export type NewsListProps = {
  news: NewsModel[]
}

export function NewsList({ news }: NewsListProps) {
  return (
    <div className="auth-system__news-list">
      {news.map((newsItem) => (
        <div key={newsItem.id} className="auth-system__news-item">
          <img src={newsItem.image} alt="" />
          <h2 className="auth-system__news-title">{newsItem.title}</h2>
          <p className="auth-system__news-text">{newsItem.content}</p>
        </div>
      ))}
    </div>
  );
}
