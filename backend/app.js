require("dotenv").config();
require("express-async-errors");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const NotFound = require("./MiddleWares/Not-Found");
const errorHandler = require("./MiddleWares/errorHandler");
const ConnectDB = require("./DB/Connect");
const productRouter = require("./Routes/Product");
const authroutes = require("./Routes/auth");

const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send('<h1>Store API </h1><a href="/api/v1/products">product routes </a>');
});

// Routes
app.use("/api/v1/products", productRouter);
app.use("/api/v1/auth", authroutes);

// Error Middlewares 
app.use(NotFound);
app.use(errorHandler);

const start = async () => {
  try {
    await ConnectDB(process.env.MONGO_URI);
    app.listen(port, () => {
      console.log(`server is running on ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();