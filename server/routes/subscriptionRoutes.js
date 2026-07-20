const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createSubscription,
    getSubscriptions,
      getSubscription,
        updateSubscription,
          deleteSubscription


} = require("../controllers/subscriptionController");

router.post("/", protect, createSubscription);
router.get("/", protect, getSubscriptions);
router.get("/:id", protect, getSubscription);
router.put("/:id", protect, updateSubscription);
router.delete("/:id", protect, deleteSubscription);

module.exports = router;
