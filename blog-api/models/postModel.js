const db = require("../config/db");

const Post = {

    getAll(callback) {
        db.query("SELECT * FROM posts", callback);
    },

    getById(id, callback) {
        db.query(
            "SELECT * FROM posts WHERE id=?",
            [id],
            callback
        );
    },

    create(post, callback) {
        db.query(
            "INSERT INTO posts(title, content, author) VALUES (?, ?, ?)",
            [post.title, post.content, post.author],
            callback
        );
    },

    update(id, post, callback) {
        db.query(
            "UPDATE posts SET title=?, content=?, author=? WHERE id=?",
            [post.title, post.content, post.author, id],
            callback
        );
    },

    delete(id, callback) {
        db.query(
            "DELETE FROM posts WHERE id=?",
            [id],
            callback
        );
    }

};

module.exports = Post;