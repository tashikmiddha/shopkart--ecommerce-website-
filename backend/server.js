const dotenv = require("dotenv");
dotenv.config({
    path: "backend/config/config.env"
});

const app = require("./app");
const connectdatabase = require("./config/database");

process.on('uncaughtException', err => {
    console.log(`error: ${err.message}`);
    console.log(`shutting down the server due to uncaught exception`);
    process.exit(1);
});

connectdatabase();

const server = app.listen(process.env.PORT, () => {
    console.log(`server started at port : ${process.env.PORT} in ${process.env.NODE_ENV}`);
});

process.on('unhandledRejection', err => {
    console.log(`error: ${err.message}`);
    console.log(`shutting down the server due to unhandled promise rejection`);
    server.close(() => {
        process.exit(1);
    });
});

