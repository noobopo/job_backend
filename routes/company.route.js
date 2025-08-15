import express from 'express'
import { DeleteCompany, getCompanyById, getMyCompany, registerCompany, updaetCompany } from '../controllers/company.controller.js'
import isAuthenticated from '../middleware/Auth.js'

const router = express.Router()

router.post('/register', isAuthenticated, registerCompany)
router.get('/mycompany', isAuthenticated, getMyCompany)
router.get('/:id', isAuthenticated, getCompanyById)
router.put('/update/:id', isAuthenticated, updaetCompany)
router.delete('/delete/:id', isAuthenticated, DeleteCompany)

export default router