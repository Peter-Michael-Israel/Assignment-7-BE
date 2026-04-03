const {Router}=require("express");

const userRouter=Router();

const {
  userExist,
  creatUser,
  UpdateUser,
  GetUser,
  GetUserById,
} = require("./user.service");

userRouter.post("/signup", async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const isExists = await userExist({ email });
    if (isExists) throw new Error("user Already Exists", { cause: 409 });

    const user = await creatUser({ name, email, password, role });
    res.status(200).json({
      message: "created user successfully",
      success: true,
      data: { user },
    });
  } catch (error) {
    res
      .status(error.cause || 500)
      .json({ message: error.message, success: false });
  }
});

userRouter.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body;
    const affected = await UpdateUser({ name, email, password, role }, { id });
    if (affected == 0) {
      throw new Error("user not found", { cause: 409 });
    }
    res.status(200).json({
      message: "user is update successfully",
      success: true,
      data: req.body,
    });
  } catch (error) {
    res
      .status(error.cause || 500)
      .json({ message: error.message, success: false });
  }
});

userRouter.get("/by-email", async (req, res, next) => {
  try {
    const { email } = req.query;
    const user = await GetUserByemail({ email });
    if (!user) throw new Error("user not found", { cause: 404 });
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(error.cause || 500).json({ message: error.message });
  }
});

userRouter.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await GetUserById(id);
    if (!user) throw new Error("user not found", { cause: 404 });
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(error.cause || 500).json({ message: error.message });
  }
});
module.exports = { userRouter };
