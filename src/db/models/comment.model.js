const { sequelize } = require("..");
const {DataTypes}=require("sequelize");
const { Post } = require("./posts.model");
const { User } = require("./users.model");



const Comment=sequelize.define("Comment",{
    content:{type:DataTypes.TEXT,allowNull:false},
    PostId:{type:DataTypes.INTEGER,allowNull:false},
    userId:{type:DataTypes.INTEGER,allowNull:false},
});

Comment.belongsTo(Post)
Post.hasMany(Comment);

Comment.belongsTo(User);
User.hasMany(Comment);

module.exports={Comment};