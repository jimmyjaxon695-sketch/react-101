import React from 'react';
import Article from './Article';

// ArticleList component receives articles array as props and maps through to render Article components
function ArticleList({ articles }) {
  return (
    <section className="articles-section">
      <h2>Latest Articles</h2>
      <div className="articles-container">
        {articles.map((article) => (
          <Article key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}

export default ArticleList;
