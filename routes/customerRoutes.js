const express = require("express");
const router = express.Router();
const c = require("../controllers/customerController");

router.post("/", c.createCustomer);
router.get("/", c.getCustomers);
router.get("/:id", c.getCustomerById);
router.put("/:id", c.updateCustomer);
router.delete("/:id", c.deleteCustomer);

module.exports = router;
