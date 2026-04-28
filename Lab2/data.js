const users = [
  { id: "u1", fullname: "Ali Hassan", email: "ali@email.com",  dob: "2000-01-15" },
  { id: "u2", fullname: "Sara Ahmed", email: "sara@email.com", dob: "1998-06-20" },
];

const articles = [
  { id: "a1", title: "GraphQL Basics",  content: "GraphQL is a query language...", authorId: "u1" },
  { id: "a2", title: "REST vs GraphQL", content: "Both are API styles...",          authorId: "u2" },
];

const comments = [
  { id: "c1", title: "Great post!",  content: "Very helpful.",      articleId: "a1" },
  { id: "c2", title: "Nice article", content: "Learned a lot.",     articleId: "a1" },
  { id: "c3", title: "Interesting",  content: "Good comparison.",   articleId: "a2" },
];

let nextArticleId = 3;

module.exports = { users, articles, comments, getNextArticleId: () => `a${nextArticleId++}` };