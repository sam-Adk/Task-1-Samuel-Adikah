const Post = require("../models/postModel");

exports.getPosts = (req, res) => {

    Post.getAll((err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
};

exports.getPost = (req, res) => {

    const id = req.params.id;

    Post.getById(id, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json(results[0]);
    });
};

exports.createPost = (req, res) => {

    const { title, content, author } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            message: "Title and Content required"
        });
    }

    Post.create(
        { title, content, author },
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.status(201).json({
                message: "Post created",
                id: result.insertId
            });
        }
    );
};

exports.updatePost = (req, res) => {

    const id = req.params.id;

    const { title, content, author } = req.body;

    Post.update(
        id,
        { title, content, author },
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Post updated"
            });
        }
    );
};

exports.deletePost = (req, res) => {

    const id = req.params.id;

    Post.delete(id, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Post deleted"
        });
    });
};