import express from 'express'
import { createApplication, getApplicants, getAppliedJobs, updateStatus } from '../controllers/application.controller.js'
import isAuthenticated from '../middleware/Auth.js'

const router = express.Router()

router.get('/apply/:id', isAuthenticated, createApplication)
router.get('/applied', isAuthenticated, getAppliedJobs)
router.get('/applicant/:id', isAuthenticated, getApplicants)
router.post('/update/:id', isAuthenticated, updateStatus)

export default router