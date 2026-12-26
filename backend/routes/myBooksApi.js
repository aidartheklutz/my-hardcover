import express from "express";
import { getAllBooks, getBooksInInterval } from "../database.js";

const router = express.Router();
router.get("/", (req, res) => {
	const { startDate, endDate } = req.query;
	let result;
	if (startDate && endDate) {
		result = getBooksInInterval(startDate, endDate);
	} else {
		result = getAllBooks();
	}

	res.json(result);
});

export default router;
