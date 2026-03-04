const Produce = require("../models/produce");

// CREATE PROCUREMENT (Manager Only)
exports.createProduce = async (req, res) => {
    try {
        const {
            name,
            type,
            tonnage,
            cost,
            salePrice,
            dealerName,
            dealerContact,
            branch
        } = req.body;

        if (tonnage <= 0 || cost <= 0 || salePrice <= 0) {
            return res.status(400).json({ message: "Numeric fields must be positive" });
        }

        const produce = await Produce.create({
            name,
            type,
            tonnage,
            cost,
            salePrice,
            dealerName,
            dealerContact,
            branch
        });

        res.status(201).json(produce);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET ALL PRODUCE
exports.getAllProduce = async (req, res) => {
    try {
        const produce = await Produce.find();
        res.json(produce);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};