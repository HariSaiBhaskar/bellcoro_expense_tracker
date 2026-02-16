const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  addTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getDashboardData
} = require("../controllers/transactionController");

router.use(auth);

router.get("/dashboard", getDashboardData);
router.post("/", addTransaction);
router.get("/", getTransactions);
router.put("/:id", updateTransaction);
router.delete("/:id", deleteTransaction);

module.exports = router;
