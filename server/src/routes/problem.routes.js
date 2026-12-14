
import express from "express";
import Problem from "../models/Problem.js";

import {
  authenticateToken,
  authorizeRoles
} from "../middleware/auth.middleware.js";

import {
  createProblemSchema,
  updateProblemSchema
} from "../validators/problem.validator.js";

const router = express.Router();

// Get all coding problems (public)
router.get("/", async (req, res, next) => {
  try {
    const problems = await Problem.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: problems.length,
      data: problems
    });
  } catch (error) {
    next(error);
  }
});

// Get one coding problem by ID (public)
router.get("/:id", async (req, res, next) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found"
      });
    }

    res.status(200).json({
      success: true,
      data: problem
    });
  } catch (error) {
    next(error);
  }
});

// Create a coding problem (admin only)
router.post(
  "/",
  authenticateToken,
  authorizeRoles("admin"),
  async (req, res, next) => {
    try {
      const validation = createProblemSchema.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: validation.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message
          }))
        });
      }

      const problem = await Problem.create(validation.data);

      res.status(201).json({
        success: true,
        message: "Problem created successfully",
        data: problem
      });
    } catch (error) {
      next(error);
    }
  }
);

// Update a coding problem (admin only)
router.patch(
  "/:id",
  authenticateToken,
  authorizeRoles("admin"),
  async (req, res, next) => {
    try {
      const validation = updateProblemSchema.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: validation.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message
          }))
        });
      }

      const problem = await Problem.findByIdAndUpdate(
        req.params.id,
        validation.data,
        {
          new: true,
          runValidators: true
        }
      );

      if (!problem) {
        return res.status(404).json({
          success: false,
          message: "Problem not found"
        });
      }

      res.status(200).json({
        success: true,
        message: "Problem updated successfully",
        data: problem
      });
    } catch (error) {
      next(error);
    }
  }
);

// Delete a coding problem (admin only)
router.delete(
  "/:id",
  authenticateToken,
  authorizeRoles("admin"),
  async (req, res, next) => {
    try {
      const problem = await Problem.findByIdAndDelete(req.params.id);

      if (!problem) {
        return res.status(404).json({
          success: false,
          message: "Problem not found"
        });
      }

      res.status(200).json({
        success: true,
        message: "Problem deleted successfully",
        data: problem
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
