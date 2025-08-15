import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import cloudinary from "../utils/Cloudinary.js";


export const userRegister = async (req, res) => {
    try {
        const { fullName, email, phoneNumber, password, role } = req.body
        if (!fullName || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "Something is missing!",
                success: false
            })
        }
        let profilePhoto = ''
        let profilePhotoId = ''
        if (req?.files?.file?.tempFilePath) {
            const result = await cloudinary.uploader.upload(req.files.file.tempFilePath)
            profilePhoto = result.url
            profilePhotoId = result.public_id
        }

        let user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({
                message: "User already exist!",
                success: false
            })
        }
        const hasePass = await bcrypt.hash(password, 10)
        await User.create({
            fullName, email, phoneNumber, password: hasePass, role, profile: {
                profilePhoto,
                profilePhotoId
            }
        })
        return res.status(201).json({
            message: "User register successfully!",
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const userLogin = async (req, res) => {
    try {
        const { email, password, role } = req.body
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Something is missing!",
                success: false
            })
        }
        let user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                message: "Wrong email or password!",
                success: false
            })
        }
        let isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({
                message: "Wrong email or password!",
                success: false
            })
        }
        if (role !== user.role) {
            return res.status(400).json({
                message: "Role does not Match!",
                success: false
            })
        }
        const token = jwt.sign({ id: user._id }, process.env.SECRET, { expiresIn: '1d' })
        return res
            .status(200)
            .cookie("token", token, {
                maxAge: 24 * 60 * 60 * 1000,
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production', // true on deploy
                sameSite: 'none' }).json({
                message: `welcome back ${user.fullName}`,
                user,
                success: true
            })
    } catch (error) {
        console.log(error);
    }
}

export const userLogout = async (req, res) => {
    try {
        return res
            .status(200)
            .cookie("token", "", {
                maxAge: 0,
                httpOnly: true,
                sameSite: "strict"
            })
            .json({
                message: "User logged out!",
                success: true
            });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Logout failed", success: false });
    }
};


export const updateProfile = async (req, res) => {
    try {
        const { fullName, email, phoneNumber, bio, skills } = req.body

        let skillsArray;
        if (skills) {
            skillsArray = skills.split(',')
        }
        const userId = req.user
        let user = await User.findById(userId)
        if (!user) {
            return res.status(404).json({
                message: "User not found!",
                success: false
            })
        }

        let reasume = ''
        let reasumeName = ''
        if (req.files?.file?.tempFilePath) {
            const result = await cloudinary.uploader.upload(
                req.files.file.tempFilePath,
                { resource_type: "auto" }
            );
            reasume = result.secure_url;
            reasumeName = result.original_filename;
        }

        if (fullName) user.fullName = fullName
        if (email) user.email = email
        if (phoneNumber) user.phoneNumber = phoneNumber
        if (bio) user.profile.bio = bio
        if (skills) user.profile.skills = skillsArray
        if (reasume) user.profile.reasume = reasume
        if (reasumeName) user.profile.reasumeName = reasumeName
        await user.save()
        return res.status(201).json({
            message: "Profile Updated Successfully!",
            user,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}





