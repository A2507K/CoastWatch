const express = require("express");
const mongoose = require("mongoose");
const Report = require("../models/Report");

const {
    authMiddleware,
    adminMiddleware,
} = require("../middleware/authMiddleware");

const cloudinary = require("../config/cloudinary");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// Upload files to Cloudinary
const uploadToCloudinary = (file, resourceType) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "coastwatch/reports",
                resource_type: resourceType,
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        stream.end(file.buffer);
    });
};

// Submit a Coastal Change Report with Images and Videos
router.post(
    "/",
    authMiddleware,

    (req, res, next) => {
        upload.fields([
            { name: "images", maxCount: 5 },
            { name: "videos", maxCount: 2 },
        ])(req, res, (err) => {
            if (err) {
                console.error("UPLOAD ERROR:", err);

                return res.status(400).json({
                    success: false,
                    message: err.message,
                });
            }

            next();
        });
    },

    async (req, res) => {
        const uploadedFiles = [];

        try {
            const {
                title,
                description,
                category,
                severity,
            } = req.body;

            let location = req.body.location;

            if (typeof location === "string") {
                location = JSON.parse(location);
            }

            if (
                !title ||
                !description ||
                !category ||
                !location?.address ||
                location.latitude === undefined ||
                location.longitude === undefined
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide all required report details.",
                });
            }

            const imageFiles = req.files?.images || [];
            const videoFiles = req.files?.videos || [];

            const uploadedImages = [];
            const uploadedVideos = [];

            // Upload images to Cloudinary
            for (const file of imageFiles) {
                const result = await uploadToCloudinary(file, "image");

                uploadedFiles.push({
                    public_id: result.public_id,
                    resource_type: "image",
                });

                uploadedImages.push(result.secure_url);
            }

            // Upload videos to Cloudinary
            for (const file of videoFiles) {
                const result = await uploadToCloudinary(file, "video");

                uploadedFiles.push({
                    public_id: result.public_id,
                    resource_type: "video",
                });

                uploadedVideos.push(result.secure_url);
            }

            // Save report in MongoDB
            const report = await Report.create({
                title,
                description,
                category,
                severity,
                location,
                images: uploadedImages,
                videos: uploadedVideos,
                reportedBy: req.user._id,
            });

            return res.status(201).json({
                success: true,
                message: "Coastal report submitted successfully!",
                report,
            });

        } catch (error) {
            console.error("REPORT SUBMISSION ERROR:", error);

            // Clean up uploaded Cloudinary files if submission fails
            for (const file of uploadedFiles) {
                try {
                    await cloudinary.uploader.destroy(
                        file.public_id,
                        { resource_type: file.resource_type }
                    );
                } catch (cleanupError) {
                    console.error(
                        "CLOUDINARY CLEANUP ERROR:",
                        cleanupError.message
                    );
                }
            }

            return res.status(500).json({
                success: false,
                message: error.message || "Unable to submit report.",
            });
        }
    }
);

// Get All Community Reports
router.get("/", async (req, res) => {
    try {
        const { category, severity, status, search } = req.query;

        const filter = {};

        if (category) filter.category = category;
        if (severity) filter.severity = severity;
        if (status) filter.status = status;

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { "location.address": { $regex: search, $options: "i" } },
            ];
        }

        const reports = await Report.find(filter)
            .populate("reportedBy", "name profileImage")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: reports.length,
            reports,
        });

    } catch (error) {
        console.error("FETCH REPORTS ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch community reports.",
        });
    }
});

// Get Reports Submitted by Logged-in Citizen
router.get("/my-reports", authMiddleware, async (req, res) => {
    try {
        const reports = await Report.find({
            reportedBy: req.user._id,
        }).sort({ createdAt: -1 });

        res.json({
            success: true,
            count: reports.length,
            reports,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch your reports.",
        });
    }
});

// Dashboard Statistics
router.get("/stats", async (req, res) => {
    try {
        const totalReports = await Report.countDocuments();

        const verifiedReports = await Report.countDocuments({
            status: "Verified",
        });

        const pendingReports = await Report.countDocuments({
            status: "Pending",
        });

        const rejectedReports = await Report.countDocuments({
            status: "Rejected",
        });

        const categoryStats = await Report.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 },
                },
            },
        ]);

        res.json({
            success: true,
            stats: {
                totalReports,
                verifiedReports,
                pendingReports,
                rejectedReports,
                categoryStats,
            },
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch dashboard statistics.",
        });
    }
});

// Add Community Comment
router.post("/:id/comments", authMiddleware, async (req, res) => {
    try {
        const { text } = req.body;

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid report ID.",
            });
        }

        if (!text || !text.trim()) {
            return res.status(400).json({
                success: false,
                message: "Comment cannot be empty.",
            });
        }

        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found.",
            });
        }

        report.comments.push({
            user: req.user._id,
            text: text.trim(),
        });

        await report.save();

        const updatedReport = await Report.findById(report._id)
            .populate("comments.user", "name profileImage");

        res.status(201).json({
            success: true,
            message: "Comment added successfully!",
            comments: updatedReport.comments,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to add comment.",
        });
    }
});

// Get Individual Report
router.get("/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid report ID.",
            });
        }

        const report = await Report.findById(req.params.id)
            .populate("reportedBy", "name profileImage");

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found.",
            });
        }

        res.json({
            success: true,
            report,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch report.",
        });
    }
});

// Admin: Delete a Report
router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    async (req, res) => {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid report ID.",
                });
            }

            const report = await Report.findByIdAndDelete(req.params.id);

            if (!report) {
                return res.status(404).json({
                    success: false,
                    message: "Report not found.",
                });
            }

            res.json({
                success: true,
                message: "Report deleted successfully.",
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Unable to delete report.",
            });
        }
    }
);

// Admin: Verify or Reject a Report
router.patch(
    "/:id/status",
    authMiddleware,
    adminMiddleware,
    async (req, res) => {
        try {
            const { status } = req.body;

            if (!["Verified", "Rejected"].includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Status must be Verified or Rejected.",
                });
            }

            const report = await Report.findByIdAndUpdate(
                req.params.id,
                { status },
                { new: true, runValidators: true }
            );

            if (!report) {
                return res.status(404).json({
                    success: false,
                    message: "Report not found.",
                });
            }

            res.json({
                success: true,
                message: `Report ${status.toLowerCase()} successfully.`,
                report,
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Unable to update report status.",
            });
        }
    }
);

module.exports = router;