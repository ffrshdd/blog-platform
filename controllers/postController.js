const Post = require("../models/Post");

// Create Post
exports.createPost = async (req, res) => {

    try {

        const post = await Post.create({

            user: req.user.id,

            title: req.body.title,

            content: req.body.content

        });

        res.status(201).json(post);

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

// Get All Posts
exports.getPosts = async (req, res) => {

    try {

        const posts = await Post.find().populate("user", "name");

        res.json(posts);

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

// Update Post
exports.updatePost = async (req, res) => {

    try {

        const post = await Post.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        res.json(post);

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

// Delete Post
exports.deletePost = async (req, res) => {

    try {

        await Post.findByIdAndDelete(req.params.id);

        res.json({

            message: "Post Deleted Successfully"

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};