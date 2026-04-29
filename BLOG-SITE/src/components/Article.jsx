import React from 'react';

// Article component receives a single article object as props and renders article preview
function Article({ article }) {
  return (
    <article className="article-item">
      <span className="topic">{article.topic}</span>
      <h3>{article.title}</h3>
      <p>{article.summary}</p>
      <div className="article-footer">
        <span className="date">{article.date}</span>
      </div>
    </article>
  );
}

export default Article;
