import { Company } from "../models/company.model.js"
import { Job } from "../models/job.model.js";
import { User } from "../models/user.model.js";
import cloudinary from "../utils/Cloudinary.js";

export const registerCompany = async (req, res) => {
    try {
        const { name } = req.body
        if (!name) {
            return res.status(400).json({
                message: "Something is missing!",
                success: false
            })
        }
        let company = await Company.findOne({ name })
        if (company) {
            return res.status(400).json({
                message: "Company already Exist!",
                success: false
            })
        }
        let user = await User.findById(req.user)
        if (user.role == "student") {
            return res.status(400).json({
                message: "This role can`t create company!",
                success: false
            })
        }
        company = await Company.create({ name, userId: req.user })
        return res.status(201).json({
            message: "Company created successfully!",
            success: true,
            company
        })
    } catch (error) {
        console.log(error);
    }
}

export const getMyCompany = async (req, res) => {
    try {
        const userId = req.user
        let companies = await Company.find({ userId })
        if (!companies) {
            return res.status(404).json({
                message: "No Company found!",
                success: false
            })
        }
        return res.status(200).json({
            companies,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const getCompanyById = async (req, res) => {
    try {
        const companyId = req.params.id
        const company = await Company.findById(companyId)
        if (!company) {
            return res.status(404).json({
                message: "Invalid Id",
                success: false
            })
        }
        return res.status(200).json({
            company,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const updaetCompany = async (req, res) => {
    try {
        const { name, description, website, location } = req.body
        let logo = ''
        if (req?.files?.file?.tempFilePath) {
            const result = await cloudinary.uploader.upload(req.files.file.tempFilePath)
            logo = result.secure_url
        }
        const updateData = { name, description, website, location, logo }
        const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true })
        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found!"
            })
        }
        return res.status(200).json({
            message: "Company Information Updated!",
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const DeleteCompany = async(req,res)=>{
    try {
        const {id} = req.params
        await Company.findByIdAndDelete(id)
        res.status(200).json({
            success:true,
            message:"Company Deleted Successfully!"
        })
    } catch (error) {
        console.log(error);
    }
}