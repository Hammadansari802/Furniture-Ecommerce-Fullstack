const product = require("../Models/ProductSchema");






const GetallProductStatic = async (req, res) => {
  const products = await product.find({});
  res.status(200).json({ products, nbHits: products.length });
};

const GetallProduct = async (req, res) => {
  const { featured, company, name, sort, fields, numericFilters } = req.query;
  const queryObject = {};
  
  if (featured) {
    queryObject.featured = featured === "true" ? true : false;
  }
  if (company) {
    queryObject.company = company;
  }
  if (name) {
    queryObject.name = name;
  }

  // --- Numeric Filters Logic (Sahi Jagah Aur Mukammal) ---
  if (numericFilters) {
    const operatorMap = {
      ">": "$gt",
      ">=": "$gte",
      "=": "$eq",
      "<": "$lt",
      "<=": "$lte",
    };
    const regEx = /(>|>=|=|<|<=)/g;
    let filter = numericFilters.replace(regEx, (match) => `-${operatorMap[match]}-`);
    
    const options = ["price", "Rating", "rating"];
    filter.split(",").forEach((item) => {
      const [field, operator, value] = item.split("-");
      if (options.includes(field)) {
        const dbField = field === "rating" ? "Rating" : field;
        queryObject[dbField] = { ...queryObject[dbField], [operator]: Number(value) };
      }
    });
  }

  console.log(queryObject);

  let result = product.find(queryObject);
  
  // sort
  if (sort) {
    const sortlist = sort.split(",").join(" ");
    result = result.sort(sortlist);
  } else {
    result = result.sort("createdAt");
  }
  
  // fields
  if (fields) {
    const fieldList = fields.split(",").join(" ");
    result = result.select(fieldList);
  }

 
  const products = await result;
  res.status(200).json({ products, nbHits: products.length });
};

module.exports = {
  GetallProduct,
  GetallProductStatic,
};