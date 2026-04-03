const { Sequelize } = require("sequelize");
const { Post, User, Comment } = require("../../db/models");

const findPost = async (condetion) => {
  const post = await Post.findOne({ where: condetion });
  return post;
};
const postDetails=async ()=>{
  const post= await Post.findAll({
    attributes:["id","title",[Sequelize.fn("COUNT",Sequelize.col("Comments.id")),"commentCount"]],
    
    include:[
      {
        model:User,
        attributes:["id","name"]
      },
      {
        model:Comment,
        attributes:["id","content"],
        paranoid:false,
      }
    ],
    group:["Post.id"],
  });
  return post;
}

const CreatPost = async (data) => {
  const post = await Post.create(data);
  return post;
};

const isDelete = async (id) => {
  const del = await Post.destroy({where:id});
  if (del == 0) {
    return false;
  }
  return true;
};

const CreatComments=async (Comments)=>{
  const comment= await Comment.bulkCreate(Comments);
  return comment; 
}

module.exports = { CreatPost, findPost, isDelete,postDetails,CreatComments};
