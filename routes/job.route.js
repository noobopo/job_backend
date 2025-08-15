import express from 'express'
import { createJob, getAdminJobs, getAllJob, getJobById } from '../controllers/job.controller.js'
import isAuthenticated from '../middleware/Auth.js'

const router = express.Router()

router.post('/post',isAuthenticated, createJob)
router.get('/alljob', getAllJob)
router.get('/admin',isAuthenticated, getAdminJobs)
router.get('/:id', getJobById)

export default router