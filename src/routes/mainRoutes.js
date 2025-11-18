const router = require("express").Router();
const controller = require("../controllers/mainController");

router.post("/chat", controller.processChat);
router.post("/parse-linkedin", controller.parseLinkedIn);
router.post("/save-lead", controller.saveLead);

module.exports = router;
