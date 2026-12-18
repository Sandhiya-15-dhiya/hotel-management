
const express = require("express");
const router = express.Router();

const pool = require("../db");
const upload = require("../middleware/upload");
const fs = require("fs");
const path = require("path");

router.post("/", upload.single("image"), async (req, res) => {
    try {
        const {
            title,
            description,
            latitude,
            longitude,
            price
        } = req.body;

        if (!title || !price) {
            return res.status(400).json({
                message: "Title and price are required"
            });
        }

        if (!Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                message: "Please enter a valid price"
            });
        }

        const image = req.file
            ? `/uploads/${req.file.filename}`
            : null;

        const result = await pool.query(
            `INSERT INTO hotels
            (title, description, image, latitude, longitude, price)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [
                title,
                description || null,
                image,
                latitude || null,
                longitude || null,
                Number(price)
            ]
        );

        res.status(201).json({
            message: "Hotel created successfully",
            hotel: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating hotel",
            error: error.message
        });
    }
});

router.get("/", async (req, res) => {
    try {
        const {
            title,
            minPrice,
            maxPrice
        } = req.query;

        let limit = Number.parseInt(req.query.limit || "10", 10);
        let offset = Number.parseInt(req.query.offset || "0", 10);

        if (
            !Number.isInteger(limit) ||
            limit < 1 ||
            limit > 100 ||
            !Number.isInteger(offset) ||
            offset < 0
        ) {
            return res.status(400).json({
                message: "Invalid limit or offset"
            });
        }

        let query = "SELECT * FROM hotels WHERE 1=1";
        let values = [];

        if (title) {
            values.push(`%${title}%`);
            query += ` AND title ILIKE $${values.length}`;
        }

        if (minPrice !== undefined) {
            if (!Number.isFinite(Number(minPrice))) {
                return res.status(400).json({
                    message: "Invalid minimum price"
                });
            }

            values.push(Number(minPrice));
            query += ` AND price >= $${values.length}`;
        }

        if (maxPrice !== undefined) {
            if (!Number.isFinite(Number(maxPrice))) {
                return res.status(400).json({
                    message: "Invalid maximum price"
                });
            }

            values.push(Number(maxPrice));
            query += ` AND price <= $${values.length}`;
        }

        // Count all matching hotels before applying pagination.
        const countQuery = query.replace("SELECT *", "SELECT COUNT(*) AS total");
        const countResult = await pool.query(countQuery, values);
        const total = Number(countResult.rows[0].total);

        query += " ORDER BY id DESC";

        values.push(limit);
        query += ` LIMIT $${values.length}`;

        values.push(offset);
        query += ` OFFSET $${values.length}`;

        const result = await pool.query(query, values);

        res.status(200).json({
            message: "Hotels fetched successfully",
            total,
            hotels: result.rows
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching hotels",
            error: error.message
        });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            "SELECT * FROM hotels WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Hotel not found" });
        }

        res.status(200).json({
            message: "Hotel fetched successfully",
            hotel: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({
            message: "Error fetching hotel",
            error: error.message
        });
    }
});

router.put("/:id", upload.single("image"), async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            description,
            latitude,
            longitude,
            price
        } = req.body;

        // Check hotel exists
        const existingHotel = await pool.query(
            "SELECT * FROM hotels WHERE id = $1",
            [id]
        );

        if (existingHotel.rows.length === 0) {
            return res.status(404).json({
                message: "Hotel not found"
            });
        }

        const oldHotel = existingHotel.rows[0];

        // Validate price
        if (
            price !== undefined &&
            (!Number.isFinite(Number(price)) || Number(price) < 0)
        ) {
            return res.status(400).json({
                message: "Please enter a valid price"
            });
        }

        // Validate latitude and longitude
        if (
            latitude !== undefined &&
            !Number.isFinite(Number(latitude))
        ) {
            return res.status(400).json({
                message: "Invalid latitude"
            });
        }

        if (
            longitude !== undefined &&
            !Number.isFinite(Number(longitude))
        ) {
            return res.status(400).json({
                message: "Invalid longitude"
            });
        }

        const image = req.file
            ? `/uploads/${req.file.filename}`
            : oldHotel.image;

        const result = await pool.query(
            `UPDATE hotels
             SET title = $1,
                 description = $2,
                 image = $3,
                 latitude = $4,
                 longitude = $5,
                 price = $6
             WHERE id = $7
             RETURNING *`,
            [
                title ?? oldHotel.title,
                description ?? oldHotel.description,
                image,
                latitude ?? oldHotel.latitude,
                longitude ?? oldHotel.longitude,
                price !== undefined ? Number(price) : oldHotel.price,
                id
            ]
        );

        res.status(200).json({
            message: "Hotel updated successfully",
            hotel: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating hotel",
            error: error.message
        });
    }
});


router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

   
        const existingHotel = await pool.query(
            "SELECT * FROM hotels WHERE id = $1",
            [id]
        );

        if (existingHotel.rows.length === 0) {
            return res.status(404).json({
                message: "Hotel not found"
            });
        }

        const hotel = existingHotel.rows[0];

        // Delete hotel from database
        await pool.query(
            "DELETE FROM hotels WHERE id = $1",
            [id]
        );

        // Delete associated image from uploads folder
        if (hotel.image) {
            const filename = path.basename(hotel.image);
            const imagePath = path.join(
                __dirname,
                "..",
                "uploads",
                filename
            );

            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        res.status(200).json({
            message: "Hotel deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting hotel",
            error: error.message
        });
    }
});


module.exports = router;
