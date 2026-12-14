// we can use this file to populate the database with data from product.json file
// populate means to fill the database with data from a file or other source. 
// In this case, we are using the product.json file to populate the database with product data.

require("dotenv").config();

const ConnectDB = require("./DB/Connect");
const product = require("./Models/ProductSchema");

const jsonProduct = require("./product.json");

const start = async () => {
  try {
    await ConnectDB(process.env.MONGO_URI);
    await product.deleteMany();
    await product.create(jsonProduct);
    console.log("Success!!!");
    process.exit(0); // exit the process after the data is populated

  } catch (error) {
    console.log(error);
    process.exit(1); // exit the process with an error code
  }
};

start();
