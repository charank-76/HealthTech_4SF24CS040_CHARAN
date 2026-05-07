const express = require("express");

const app = express();

require("./config/db");

const authRoutes =
require("./routes/authRoutes");

const prescriptionRoutes =
require("./routes/prescriptionRoutes");



app.use(express.json());



app.use(
    "/auth",
    authRoutes
);



app.use(
    "/prescription",
    prescriptionRoutes
);



app.listen(3000, () => {

    console.log("Server Running");
});