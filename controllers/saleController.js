const Sale = require("../models/Sale");
const CreditSale = require("../models/creditSale");
const Produce = require("../models/produce");

// REGULAR SALE
exports.createSale = async (req, res) => {
    try {
        const { produceId, quantity, amountPaid, buyerName } = req.body;

        const produce = await Produce.findById(produceId);
        if (!produce) return res.status(404).json({ message: "Produce not found" });

        // Business Rule: Only available stock can be sold
        if (produce.tonnage < quantity) {
            return res.status(400).json({ message: "Insufficient stock" });
        }

        // Reduce stock
        produce.tonnage -= quantity;
        await produce.save();

        const sale = await Sale.create({
            produce: produceId,
            quantity,
            amountPaid,
            buyerName,
            salesAgent: req.user.id
        });

        res.status(201).json(sale);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// CREDIT SALE
exports.createCreditSale = async (req, res) => {
    try {
        const {
            produceId,
            quantity,
            buyerName,
            nin,
            location,
            contact,
            amountDue,
            dueDate,
            dispatchDate
        } = req.body;

        const produce = await Produce.findById(produceId);
        if (!produce) return res.status(404).json({ message: "Produce not found" });

        if (produce.tonnage < quantity) {
            return res.status(400).json({ message: "Insufficient stock" });
        }

        // Reduce stock
        produce.tonnage -= quantity;
        await produce.save();

        const creditSale = await CreditSale.create({
            produce: produceId,
            quantity,
            buyerName,
            nin,
            location,
            contact,
            amountDue,
            salesAgent: req.user.id,
            dueDate,
            dispatchDate
        });

        res.status(201).json(creditSale);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};