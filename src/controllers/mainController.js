const parseLinkedInHTML = require("../services/linkedinParser");
const processTextWithGPT = require("../services/chatgpt");
const Lead = require("../db/Lead");

exports.processChat = async (req, res) => {
  try {
    const { text } = req.body;
    const extracted = await processTextWithGPT(text);
    res.json({ extracted });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.parseLinkedIn = async (req, res) => {
  try {
    const { html } = req.body;
    const parsed = parseLinkedInHTML(html);
    res.json({ parsed });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.saveLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.json({ success: true, lead });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
