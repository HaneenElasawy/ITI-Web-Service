const { users, articles, comments, getNextArticleId } = require("./data");

function populateArticle(article) {
  return {
    ...article,
    author:   users.find(u => u.id === article.authorId),
    comments: comments.filter(c => c.articleId === article.id),
  };
}

const resolvers = {
  articles: () => articles.map(populateArticle),

  article: ({ id }) => {
    const article = articles.find(a => a.id === id);
    return article ? populateArticle(article) : null;
  },

  createArticle: ({ title, content, authorId }) => {
    const newArticle = { id: getNextArticleId(), title, content, authorId };
    articles.push(newArticle);
    return populateArticle(newArticle);
  },
};

module.exports = resolvers;