const { Router } = require("express");
const {
  CreatPost,
  findPost,
  isDelete,
  postDetails,
} = require("./post.service");
const { CreatComments } = require("./post.service");
const { findcomment, CreatComment } = require("../comment/comment.service");

const postRouter = Router();

postRouter.post("/", async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;
    if (!title || !content || !userId)
      throw new Error("title,content and userId are required", { cause: 409 });
    const post = await CreatPost({ title, content, userId });
    res.status(200).json({ message: "post created successfully", data: post });
  } catch (error) {
    res
      .status(error.cause || 500)
      .json({ message: error.message, success: false });
  }
});

postRouter.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;
    const Fpost = await findPost({ id });
    if (!Fpost) throw new Error("post not found", { cause: 409 });
    if (Fpost.userId != userId)
      throw new Error("Unauthorized: You can only delete your own posts", {
        cause: 409,
      });
    const del = await isDelete({ id });
    res
      .status(200)
      .json({ message: "post  deleted", success: true, delete: { del } });
  } catch (error) {
    console.log(error.cause);
    res.status(error.cause || 500).json({ message: error.message });
  }
});

postRouter.get("/details", async (req, res, next) => {
  try {
    const post = await postDetails();
    res.status(200).json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

postRouter.get("/comment-count", async (req, res, next) => {
  try {
    const post = await postDetails();
    res.status(200).json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

postRouter.post("/comment", async (req, res, next) => {
  try {
    const com = req.body;
    const comments = await CreatComments(com);
    res.status(200).json({
      message: "comments Created.",
      comment: { comments },
      success: true,
    });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
});

postRouter.post("/find-or-creat", async (req, res, next) => {
  try {
    const { userId, PostId, content } = req.body;
    const comment = await findcomment({ userId, PostId, content });
    
    if (!comment) {
      const creatcomment = await CreatComment({userId, PostId, content});
      return res.status(200).json({ created: true, data: creatcomment });
    }
     res.status(200).json({ created: false, data: comment });
    
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
});

module.exports = { postRouter };
