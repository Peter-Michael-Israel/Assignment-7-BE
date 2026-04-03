const express=require("express");
const {sequelize,connectioDB}=require("./db");
const { userRouter,postRouter, commentRouter } = require("./module");

const app=express();
const port=3000;

connectioDB();
sequelize.sync();
app.use(express.json({}));
app.use("/user",userRouter)
app.use("/post",postRouter)
app.use("/comment",commentRouter)
app.listen(port,()=>{
    console.log("this is port ",port);
})