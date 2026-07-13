const Comment = require("../models/Comment");

// Create Comment
exports.createComment = async (req, res) => {

    try {

        const comment = await Comment.create({

            user: req.user.id,

            post: req.body.post,

            comment: req.body.comment

        });

        res.status(201).json(comment);

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

// Get Comments
exports.getComments = async (req, res) => {

    try {

        const comments = await Comment.find({

            post: req.params.postId

        })

        .populate("user","name")

        .populate("post","title");

        res.json(comments);

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

// Delete Comment
exports.deleteComment = async (req,res)=>{

    try{

        await Comment.findByIdAndDelete(req.params.id);

        res.json({

            message:"Comment Deleted Successfully"

        });

    }

    catch(err){

        res.status(500).json({

            message:err.message

        });

    }

};