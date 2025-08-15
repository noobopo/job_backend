import { Job } from "../models/job.model.js"

export const createJob = async (req, res) => {
    try {
        const { title, description, requirments, salary, experiance, location, jobType, position, companyId } = req.body
        if (!title || !description || !requirments || !salary || !experiance || !location || !jobType || !position || !companyId) {
            return res.status(400).json({
                message: "Somethong is missing!",
                success: false
            })
        }
        const userId = req.user
        let requirmentsArray = requirments.split(',')
        const job = await Job.create({ title, description, requirments: requirmentsArray, salary: Number(salary), experiance, location, jobType, position: Number(position), companyId, userId })
        return res.status(201).json({
            message: "New Job Created",
            success: true,
            job
        })
    } catch (error) {
        console.log(error);
    }
}

export const getAllJob = async (req, res) => {
    try {
        const keyword = req.query.keyword || ""
        const query = {
            $or: [
                { title: { $regex: keyword, $options: 'i' } },
                { description: { $regex: keyword, $options: 'i' } }
            ]
        }
        const jobs = await Job.find(query).populate({
            path: "companyId"
        }).sort({ createdAt: -1 })
        if (!jobs) {
            return res.status(404).json({
                message: "Job not found!",
                success: false
            })
        }
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id        
        const job = await Job.findById(jobId).populate({
            path:"applications"
        })
        if (!job) {
            return res.status(404).json({
                message: "Invalid Id",
                success: false
            })
        }
        return res.status(200).json({
            job,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.user
        const jobs = await Job.find({userId : adminId}).populate({
            path:"companyId"
        })
        if (!jobs) {
            return res.status(404).json({
                message: "No job Found!",
                success: false
            })
        }
        return res.status(200).json({
            success: true,
            jobs
        })
    } catch (error) {
        console.log(error);
    }
}


