const User = require('./user');
const Post = require('./post');
const Comment = require('./comment');

// User → Posts
User.hasMany(Post, {
    foreignKey: 'userId',
    as: 'posts'
});

Post.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
});

// Post → Comments
Post.hasMany(Comment, {
    foreignKey: 'postId',
    as: 'comments'
});

Comment.belongsTo(Post, {
    foreignKey: 'postId',
    as: 'post'
});

// User → Comments
User.hasMany(Comment, {
    foreignKey: 'userId',
    as: 'comments'
});

Comment.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
});

module.exports = { User, Post, Comment };