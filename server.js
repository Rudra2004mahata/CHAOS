require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/db/connect");

const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(cors());

connectDB();

app.use("/api", require("./src/routes/mainRoutes"));

app.listen(process.env.PORT, () =>
  console.log("Server running on port", process.env.PORT)
);
