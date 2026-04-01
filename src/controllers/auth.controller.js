import { TokenBlackList } from "../models/tokenBlackList.model";
import { User } from "../models/user.model";
import jwt from "jsonwebtoken";
import { sendRegistrationEmail } from "../utils/email";

/**
 * user register controller
 * POST api/auth/register
*/

export const userRegister = async (req, res) => {
 try {
  const {name, email, password} = req.body;

  const existingUser = await User.findOne({email});

  if(existingUser) {
    res.status(422).json({success: false, message:"Invalid Credentials"})
  };

  const user = await User.create({
    name,
    email,
    password,
  });

  const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: "3d"});

  res.cookie("token", token);

  await sendRegistrationEmail(user.name, user.email)

  return res.status(201).json({
    success: true,
    message: "User Account created successfully",
    user:{
      id: user._id,
      name: user.name,
      email: user.email
    },
    token
  })
} catch (error) {
   return res.status(500).json({
     message: "Internal Server Error",
     error: message.error
   }) 
  }
}

/**
 * User Login controller
 * POST api/auth/login
*/

export const userLogin = async (req, res) => {
  try {
    const {email, password} = req.body;
    
    const user = await User.findOne({email}).select("+password");
    
    if (!user) {
      return res.status().json({success: false, message: "Invalid Credentials"});
    };
    
    const isValidPassword = await User.comparePassword(password);
    
    if (!isValidPassword) {
      return res.status().json({success: false, message: "Email or password is invalid"});
    };
    
    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: "3d"});
    
    res.cookie("token", token);
    
    return res.status(201).json({
      success: true,
      message: "User Login successfull",
      user:{
        id: user._id,
        name: user.name,
        email: user.email
      },
      token
    })
    
  } catch (error) { 
    return res.status(500).json({
      message: "Internal Server Error",
      error: message.error
    }) 
  }
}

/**
 * User Logout controller
 * POST api/auth/logout
 */

export const userLogout = async (req, res) => {
  try {
    const token = req.cookies.token || req.headers.authorization.split(" ")[1];

    if(!token) {
      return res.status(200).json({success: false, message: "User Logged out Successfully"});
    }

    await TokenBlackList.create({token});
    
    res.clearCookie("token");
    return res.status(200).json({success: false, message: "User Logged out Successfully"});
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: message.error
    }) 
  }
}