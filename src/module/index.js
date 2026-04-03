const { commentRouter } = require("./comment/comment.controller");
const { postRouter } = require("./post/post.controller");
const {userRouter}=require("./user/user.controller");



module.exports={userRouter,postRouter,commentRouter};