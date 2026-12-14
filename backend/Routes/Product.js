const express = require("express");
const routes = express.Router();

const {
  GetallProduct,
  GetallProductStatic,
} = require("../Controllers/products");
routes.route("/").get(GetallProduct);
routes.route("/static").get(GetallProductStatic);

module.exports = routes;
