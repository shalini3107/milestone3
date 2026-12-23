const errorMiddleware = (err, req, res, next) => {

    console.error(err);

    // Invalid MongoDB ID or other cast errors
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    // Mongoose validation errors
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    // Duplicate key errors
    if (err.code === 11000) {
        return res.status(400).json({
            success: false,
            message: "Duplicate value"
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

module.exports = errorMiddleware;