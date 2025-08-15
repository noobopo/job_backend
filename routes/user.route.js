import express from 'express'
import { updateProfile, userLogin, userLogout, userRegister } from '../controllers/user.controller.js'
import isAuthenticated from '../middleware/Auth.js'

const router = express.Router()

router.post('/register',userRegister)
router.post('/login', userLogin)
router.get('/logout', userLogout)
router.post('/update',isAuthenticated, updateProfile)

export default router