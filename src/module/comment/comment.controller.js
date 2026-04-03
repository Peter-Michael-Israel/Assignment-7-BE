const { Router } = require("express");
const {
  CreatComment,
  CreatComments,
  findcomment,
  isupdate,
  search,
  last3comment,
  commentdetails,
} = require("./comment.service");
const { findPost } = require("./../post/post.service");

const commentRouter = Router();

commentRouter.post("/", async (req, res, next) => {
  try {
    const { content, userId, PostId } = req.body;
    if (!content || !userId || !PostId)
      throw new Error("content and userId and PostId are required", {
        cause: 409,
      });
    const post = await findPost({ id: PostId });
    if (!post) throw new Error("not found post", { cause: 409 });
    if (post.userId != userId)
      throw new Error("This user does not have a post.", { cause: 409 });
    const comment = await CreatComment(req.body);
    res.status(200).json({
      message: " comments created successfully",
      success: true,
      com: { comment },
    });
  } catch (error) {
    res
      .status(error.cause || 500)
      .json({ message: error.message, success: false });
  }
});

commentRouter.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { content, userId } = req.body;
    const comment = await findcomment({ id });
    console.log(comment);
    console.log(userId);

    if (!comment) throw new Error("comment not found", { cause: 409 });
    if (comment.userId !== userId)
      throw new Error("your are not authorized to update this comment .", {
        cause: 409,
      });
    const comm = await isupdate({ content, userId }, { id });
    res.status(200).json({
      message: "updated successfully",
      success: true,
      update: { comm },
    });
  } catch (error) {
    res
      .status(error.cause || 500)
      .json({ message: error.message, success: false });
  }
});

commentRouter.get("/search", async (req, res, next) => {
  try {
    const {word} = req.query;
    const { count, rows } = await search(word);
    if ((count === 0)) throw new Error("no comment found",{cause:409});
    res.status(200).json({count:{count},comments:{rows}});
  } catch (error) {
    res.status(error.cause||500).json({message:error.message,success:false});
  }
});

commentRouter.get("/latest/:postId", async (req, res) => {
  try {
    const { postId } = req.params;

    const comments= await last3comment(postId);

    if (comments.length === 0) {
      return res.status(404).json({ message: "not found comment" });
    }

    res.status(200).json({
      success: true,
      data: comments
    });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
});


commentRouter.get("/details/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const comment=await commentdetails(id);
    if (!comment) {
      return res.status(404).json({ 
        success: false, 
        message: "Comment not found" 
      });
    }

    res.status(200).json({
      success: true,
      data: comment
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

module.exports = { commentRouter };
