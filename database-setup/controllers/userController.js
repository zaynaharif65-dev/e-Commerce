const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const addUser = async (req, resp)=>{
    let user = new User(req.body);
    let result = await user.save();
    resp.send("user added successfully");
};

const getUser = async (req, resp)=>{
    let user = await User.find()
    resp.json(user)
}
const getUserByid = async(req, resp)=>{
    let user =  await User.findById(req.params.id)
    resp.json(user)
}
const updateUser = async(req, resp)=>{
    let user = await User.findByIdAndUpdate(req.params.id, req.body,{new:true})
    resp.json(user)
}
const deleteUser = async(req,resp)=>{
await User.findByIdAndDelete(req.params.id)
    resp.send("user deleted")
}


const loginUser = async (req, resp) => {

  let data = await User.findOne({
    email: req.body.email
  });

  if (!data) {
    return resp.status(401).json({
      success: false,
      message: "Invalid email or password"
    });
  }

  const match = await bcrypt.compare(
    req.body.password,
    data.password
  );

  if (!match) {
    return resp.status(401).json({
      success: false,
      message: "Invalid email or password"
    });
  }

  // JWT
const token = jwt.sign(
  {
    id: data._id,
    role: data.role
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "1d"
  }
);

resp.cookie("token", token, {
  httpOnly: true
});
resp.json({
  success: true,
  message: "Login successful",
  user: {
    id: data._id,
    name: data.name,
    email: data.email,
    role: data.role
  }
});
};


const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Password ko hash karo
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name: name,
      email: email,
      password: hashedPassword
    });

    await user.save();

    res.json({
      message: "User registered successfully",
      user: user
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Signup failed"
    });
  }
};
const updateUserInfo = async (req, resp) => {
  try {
    const { userId, phone, address, city, postalCode } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      {
        phone,
        address,
        city,
        postalCode
      },
      { new: true }
    );

    resp.json({
      message: "User information updated",
      user: user
    });

  } catch (error) {
    console.log(error);

    resp.status(500).json({
      message: "User information could not be updated"
    });
  }
};
module.exports = {addUser, getUser, getUserByid,updateUser, deleteUser, loginUser, signup,updateUserInfo}