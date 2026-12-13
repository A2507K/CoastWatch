const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
            trim: true,
        },

        category: {
            type: String,
            enum: [
                "Coastal Erosion",
                "Coastal Flooding",
                "Shoreline Change",
                "High Waves",
                "Other",
            ],
            required: true,
        },

        severity: {
            type: String,
            enum: ["Low", "Moderate", "High", "Critical"],
            default: "Moderate",
        },

        location: {
            address: {
                type: String,
                required: true,
            },

            latitude: {
                type: Number,
                required: true,
                min: -90,
                max: 90,
            },

            longitude: {
                type: Number,
                required: true,
                min: -180,
                max: 180,
            },
        },

        images: [
            {
                type: String,
            },
        ],

        videos: [
            {
                type: String,
            },
        ],

        comments: [
            {
                user: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                    required: true,
                },
                text: {
                    type: String,
                    required: true,
                    trim: true,
                },
                createdAt: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],

        status: {
            type: String,
            enum: ["Pending", "Verified", "Rejected"],
            default: "Pending",
        },

        reportedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Report", reportSchema);