const express = require("express");
const router = express.Router();
const pensionController = require("../controllers/pensionController");

router.get("/", pensionController.getPension);
router.post("/", pensionController.createPension);
router.put("/:id", pensionController.updatePension);
router.delete("/:id", pensionController.deletePension);

module.exports = router;
