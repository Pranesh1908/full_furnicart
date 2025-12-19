
const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.register = async (req,res)=>{
 const {email,mobile,password}=req.body;
 const hash = await bcrypt.hash(password,10);
 await new User({email,mobile,password:hash}).save();
 res.json({message:"Registered Successfully"});
};

exports.login = async (req,res)=>{
 const {email,password}=req.body;
 const user = await User.findOne({email});
 if(!user) return res.status(400).json({message:"User not found"});
 const ok = await bcrypt.compare(password,user.password);
 if(!ok) return res.status(400).json({message:"Invalid password"});
 res.json({message:"Login successful"});
};
