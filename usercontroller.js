import user from "./model.js";

import bcrypt from "bcrypt";





export const userregister = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "Name, email and password are required" });
    }

    const hashedpassword = await bcrypt.hash(password, 10);
    try {
        const existinguser = await user.finduserbyemail(email);

        if (existinguser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const newuser = await user.create(name, email, hashedpassword);

        if (newuser) {
            res.status(201).json({message: "User registered successfully", userId: newuser.insertId });
        } else {
            res.status(500).json({ message: "Failed to register user  server error" });

        }
    } catch (error) {
        console.error("Error during user registration:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};



export const userlogin = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    try {
        const existinguser = await user.finduserbyemail(email);

        if (!existinguser) {
            return res.status(404).json({message: "User not found"});  
        }


        const passwordMatch = await bcrypt.compare(password, existinguser.password);

        if (!passwordMatch) {
            return res.status(401).json({message: "Invalid credentials"});
        }
        res.status(200).json({message: "Login successful", userId: existinguser.id});
    } catch (error) {
        console.error("Error during user login:", error);
        res.status(500).json({message: "Internal server error"});
    }
};


