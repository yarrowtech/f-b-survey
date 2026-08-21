const express = require("express");
const { createSurvey, getSurveys, getSurveyById } = require("../controllers/surveyController");

const router = express.Router();

router.post("/", createSurvey);
router.get("/", getSurveys);
router.get("/:id", getSurveyById);

module.exports = router;
