const SurveyResponse = require("../models/SurveyResponse");

async function createSurvey(req, res) {
  try {
    const survey = await SurveyResponse.create(req.body);
    res.status(201).json({ success: true, data: survey });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ success: false, message: err.message });
    }
    res.status(500).json({ success: false, message: "Server error" });
  }
}

async function getSurveys(req, res) {
  try {
    const surveys = await SurveyResponse.find().sort({ createdAt: -1 });
    res.json({ success: true, count: surveys.length, data: surveys });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
}

async function getSurveyById(req, res) {
  try {
    const survey = await SurveyResponse.findById(req.params.id);
    if (!survey) {
      return res.status(404).json({ success: false, message: "Not found" });
    }
    res.json({ success: true, data: survey });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
}

module.exports = { createSurvey, getSurveys, getSurveyById };
