const { Comment, User, Post } = require("../../db/models");
const { Op } = require("sequelize");

const findcomment = async (condetion) => {
  const comm = await Comment.findOne({ where: condetion });
  return comm;
};

const CreatComment = async (data) => {
  const comment = await Comment.create(data);
  return comment;
};

const isupdate = async (newdata, id) => {
  const update = await Comment.update(newdata, { where: id });
  return update;
};

const search = async (data) => {
  const find = await Comment.findAndCountAll({
    where: {
      content: {
        [Op.like]: `%${data}%`,
      },
    },
  });
  return find;
};

const last3comment = async (PostId) => {
  const comments = await Comment.findAll({
    where: { PostId },
    order: [["createdAt", "DESC"]],
    limit: 3,
  });
  return comments;
};

const commentdetails = async (id) => {
  const comment = await Comment.findByPk(id, {
    include: [
      {
        model: User,
        attributes: ["id", "name", "email"],
      },
      {
        model: Post,
        attributes: ["id", "title"],
      },
    ],
  });
  return comment;
};

module.exports = {
  CreatComment,
  isupdate,
  findcomment,
  search,
  last3comment,
  commentdetails,
};
