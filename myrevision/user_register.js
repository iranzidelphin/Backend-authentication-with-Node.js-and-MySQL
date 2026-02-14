import connectpool from "./db";
import user from "./model.js";
import dotenv from "dotenv";
import { userregister } from './usercontroller';
dotenv.config();

export const userregister = async (req, res) => {
    const { name, email, password } = req.body;

  const hashedpassword = await bcrypt.hash(password,10);
 
  try {
    const exsistuser = await user.finduserbyemail(email);
    if (exsistuser){
        return res.status(400).json({message: "User already exists"});
    }
    
  } catch (error) {
    res.status(500).json({message: "Internal server error"});
  }
const newuser = await user.create(name,password,email);
if (newuser) {
    res.status(201).json({message: "User registered successfully", userId: newuser.insertId });
}
else {
    res.status(500).json({message: "Failed to register user  server error"});
}
}