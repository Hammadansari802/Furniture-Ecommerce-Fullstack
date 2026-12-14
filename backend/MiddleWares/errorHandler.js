const ErrorHandler = async(err, req, res , next) => {
  console.log(err);

    return res.status(500).json({ msg: "something Wrong" });
};
module.exports = ErrorHandler;
