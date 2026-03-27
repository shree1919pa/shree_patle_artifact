const express = require("express");
const SearchHistory = require("../models/SearchHistory");

const router = express.Router();

/* GET USER SEARCH HISTORY */
router.get("/", async (req, res) => {
  try {

    const history = await SearchHistory.find({
      userId: req.user.id
    }).sort({ searchedAt: -1 }).limit(50);

    res.json(history);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;