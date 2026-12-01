import { Router } from 'express';
import { createUser } from '../controllers/user.controller.js';
const router = Router();

/**
 * @swagger
 * /api/signup:
 *   post:
 *     summary: Register a new user account
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - empId
 *               - firstName
 *               - lastName
 *               - company
 *               - email
 *               - password
 *               - confirmPassword
 *             properties:
 *               empId:
 *                 type: string
 *                 example: EMP001
 *               firstName:
 *                 type: string
 *                 example: John
 *               lastName:
 *                 type: string
 *                 example: Doe
 *               company:
 *                 type: string
 *                 example: Acme Corp
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john.doe@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Secret@123
 *               confirmPassword:
 *                 type: string
 *                 format: password
 *                 example: Secret@123
 *               companyMail:
 *                 type: string
 *                 format: email
 *               department:
 *                 type: string
 *               role:
 *                 type: string
 *               phone:
 *                 type: string
 *               address:
 *                 type: string
 *               profileImage:
 *                 type: string
 *               outlookId:
 *                 type: string
 *               termsAccepted:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Validation error or passwords do not match
 */
router.post('/', createUser);

export default router;
