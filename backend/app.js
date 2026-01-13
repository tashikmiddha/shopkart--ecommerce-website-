const express = require("express");
const Errormiddle = require("./middleware/errors");
const cookieparser = require("cookie-parser");
const cors = require("cors");
const multer = require("multer");

// Create the app
const app = express();

// CORS Configuration - ADDED FOR FRONTEND INTEGRATION
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

// Multer configuration for file uploads - MUST be before express.json and express.urlencoded
const storage = multer.memoryStorage();
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 
    }
});

// Store upload middleware in app for use in routes
app.set('upload', upload);

// Body parser middleware
app.use(express.json());
app.use(cookieparser());
app.use(express.urlencoded({ extended: false }));

const products = require("./routes/product");
const auth = require("./routes/auth");
const order = require("./routes/order");

const Errorhandler = require("./utils/errorhandler");

app.use('/api/v1', products);
app.use('/api/v1', auth);
app.use('/api/v1', order);

// Apply error handling middleware
app.use(Errormiddle);

module.exports = app;

