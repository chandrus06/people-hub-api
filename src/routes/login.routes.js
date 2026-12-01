import { Router } from "express";

import { loginUser } from "../controllers/login.controller.js";

const router = Router();

/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: Authenticate a user and return a JWT token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - empId
 *               - password
 *             properties:
 *               empId:
 *                 type: string
 *                 example: EMP001
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Welcome@123
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: User not yet registered or invalid password
 *       500:
 *         description: Failed to login
 */
router.post('/', loginUser);

export default router;
