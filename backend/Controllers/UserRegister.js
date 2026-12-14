const User = require("../Models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ msg: "please provide name email and password " });
    }

    const ExistingUser = await User.findOne({ email: email.toLowerCase() });
    if (ExistingUser) {
      return res
        .status(400)
        .json({ msg: "Email or Username are already taken" });
    }

    const hashedpassword = await bcrypt.hash(password, 10);
    console.log(hashedpassword);

    const CreateUser = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedpassword,
    });

    const token = jwt.sign(
      { userId: CreateUser._id, name: CreateUser.name },
      process.env.JWT_SECRET,
    );
    res.status(200).json({
      CreateUser: {
        id: CreateUser._id,
        name: CreateUser.name,
        email: CreateUser.email,
      },
      token,
    });
  } catch (error) {
    console.log("Register failed", error);
    return res.status(400).json({ msg: "server error  " });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json("please provide Email and password");
    }

    const FindingUser = await User.findOne({ email: email.toLowerCase() });
    if (!FindingUser) {
      return res.status(401).json("Invalid Email and password");
    }

    const IsMatching = await bcrypt.compare(password, FindingUser.password);
    if (!IsMatching) {
      return res.status(401).json("Invalid Email and password");
    }

    const token = await jwt.sign(
      { userId: FindingUser._id, email: FindingUser.email },
      
      process.env.JWT_SECRET,
    );
    return res.status(200).json({
      user: {
        id: FindingUser._id,
        name: FindingUser.name,
        email: FindingUser.email,
      },
      token,
    });
  } catch (error) {
    console.log("Login Failed", error);
    return res.status(500).json({ msg: "server error" });
  }
};

module.exports = {
  register,
  login,
};
