const {sequelize}=require("..");
const {DataTypes}=require("sequelize");
const { User } = require("./users.model");


const Post=sequelize.define("Post",{
    title:{type:DataTypes.STRING,allowNull:false},
    content:{type:DataTypes.TEXT,allowNull:false,},
    userId:{type:DataTypes.INTEGER,allowNull:false},
    
},{paranoid:true});

Post.belongsTo(User);
User.hasMany(Post);


module.exports={Post};

