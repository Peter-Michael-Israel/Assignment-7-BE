const { Sequelize } = require("sequelize");
const sequelize = new Sequelize("social_app", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

function connectioDB() {
  sequelize
    .authenticate()
    .then(() => {
      console.log("connection is success");
    })
    .catch((error) => {
      console.log("connection error in DB", error);
    });
}

module.exports = { sequelize, connectioDB };
