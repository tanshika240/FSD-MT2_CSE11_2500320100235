const express = require("express");
const router = express.Router();
const c = require("../controllers/roomcontroller");

router.post("/", c.createRoom);
router.get("/", c.getRooms);
router.get("/:id", c.getRoomById);
router.put("/:id", c.updateRoom);
router.delete("/:id", c.deleteRoom);

module.exports = router;
