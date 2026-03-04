const router = require("express").Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
    createProduce,
    getAllProduce
} = require("../controllers/produceController");

// Only Manager can create procurement
router.post(
    "/",
    authMiddleware,
    roleMiddleware(["manager"]),
    createProduce
);

// All logged in users can view stock
router.get("/", authMiddleware, getAllProduce);

module.exports = router;