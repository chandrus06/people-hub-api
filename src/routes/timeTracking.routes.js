import { Router } from "express";
import { punchedIn, punchedOut, getAllWorkingHours } from "../controllers/timeTracking.controller.js";
const router = Router();

/**
 * @swagger
 * /api/time-tracking/punch-in:
 *   post:
 *     summary: Record employee punch-in time
 *     tags: [Time Tracking]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - empId
 *             properties:
 *               empId:
 *                 type: string
 *                 example: EMP001
 *     responses:
 *       201:
 *         description: Punched in successfully
 *       400:
 *         description: Already punched in
 *       500:
 *         description: Internal server error
 */
router.post('/punch-in', punchedIn);

/**
 * @swagger
 * /api/time-tracking/punch-out:
 *   post:
 *     summary: Record employee punch-out time
 *     tags: [Time Tracking]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - empId
 *             properties:
 *               empId:
 *                 type: string
 *                 example: EMP001
 *     responses:
 *       200:
 *         description: Punched out successfully
 *       400:
 *         description: Not punched in
 *       500:
 *         description: Internal server error
 */
router.post('/punch-out', punchedOut);

/**
 * @swagger
 * /api/time-tracking/getallworkinghours:
 *   post:
 *     summary: Get all working hours for an employee
 *     tags: [Time Tracking]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - empId
 *             properties:
 *               empId:
 *                 type: string
 *                 example: EMP001
 *     responses:
 *       200:
 *         description: Fetched working hours successfully
 *       400:
 *         description: empId is required
 *       500:
 *         description: Internal server error
 */
router.post('/getallworkinghours', getAllWorkingHours);

export default router;
