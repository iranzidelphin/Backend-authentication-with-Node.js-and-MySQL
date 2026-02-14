
import user from "./model.js";
import bcrypt from "bcrypt";

import dotenv from "dotenv";
dotenv.config();


export const userlogin = async (req, res) => {
    const {name, email, password} = req.body;


    try {
        const existinguser = await user.finduserbyemail(email);
        if (!existinguser) {
            return res.status(404).json({message: "User not found"});
        }
        const ispasswordcorrect = await bcrypt.compare(password, existinguser.password);
        if (!ispasswordcorrect) {
            return res.status(400).json({message: "Invalid credentials"});
        }
        res.status(200).json({message: "Login successful", user: existinguser});
    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
}