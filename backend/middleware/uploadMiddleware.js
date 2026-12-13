const multer = require("multer");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowedImages = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
    ];

    const allowedVideos = [
        "video/mp4",
        "video/quicktime",
        "video/webm",
    ];

    if (
        allowedImages.includes(file.mimetype) ||
        allowedVideos.includes(file.mimetype)
    ) {
        cb(null, true);
    } else {
        cb(
            new Error(
                "Only JPG, JPEG, PNG, WEBP, MP4, MOV and WEBM files are allowed!"
            )
        );
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 50 * 1024 * 1024, // Maximum 50 MB per file
        files: 7, // Maximum 5 images + 2 videos
    },
});

module.exports = upload;