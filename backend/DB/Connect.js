const mongoose = require("mongoose");

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const ConnectDB = (url) => {
  return mongoose.connect(url);
};
module.exports = ConnectDB;
