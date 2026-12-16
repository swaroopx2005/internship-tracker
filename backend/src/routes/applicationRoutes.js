
const express = require("express");
const router = express.Router();

const {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");

// Get all applications
router.get("/", getApplications);

// Add application
router.post("/", addApplication);

// Update application
router.put("/:id", updateApplication);

// Delete application
router.delete("/:id", deleteApplication);

module.exports = router;
