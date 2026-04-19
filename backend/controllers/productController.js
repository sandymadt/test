const Product = require("../models/Product");

const requiredFields = ["name", "category", "price", "quantity", "minStock"];
const numericFields = ["price", "quantity", "minStock"];

const toPayload = (body) => {
  const payload = {};

  if (Object.prototype.hasOwnProperty.call(body, "name")) {
    payload.name = String(body.name).trim();
  }

  if (Object.prototype.hasOwnProperty.call(body, "category")) {
    payload.category = String(body.category).trim();
  }

  for (const key of numericFields) {
    if (Object.prototype.hasOwnProperty.call(body, key)) {
      payload[key] = Number(body[key]);
    }
  }

  return payload;
};

const validateCreateBody = (body) => {
  const missing = requiredFields.filter(
    (field) => body[field] === undefined || body[field] === null || body[field] === ""
  );

  if (missing.length > 0) {
    return { valid: false, message: `Missing required fields: ${missing.join(", ")}` };
  }

  const invalidNumbers = numericFields.filter((field) => Number.isNaN(Number(body[field])));
  if (invalidNumbers.length > 0) {
    return {
      valid: false,
      message: `These fields must be valid numbers: ${invalidNumbers.join(", ")}`,
    };
  }

  return { valid: true };
};

const validateUpdateBody = (body) => {
  const allowed = [...requiredFields];
  const incomingKeys = Object.keys(body);

  if (incomingKeys.length === 0) {
    return { valid: false, message: "Request body cannot be empty" };
  }

  const invalidKeys = incomingKeys.filter((key) => !allowed.includes(key));
  if (invalidKeys.length > 0) {
    return {
      valid: false,
      message: `Invalid fields in request: ${invalidKeys.join(", ")}`,
    };
  }

  const invalidNumbers = numericFields.filter(
    (field) => Object.prototype.hasOwnProperty.call(body, field) && Number.isNaN(Number(body[field]))
  );

  if (invalidNumbers.length > 0) {
    return {
      valid: false,
      message: `These fields must be valid numbers: ${invalidNumbers.join(", ")}`,
    };
  }

  return { valid: true };
};

const getAllProducts = async (req, res, next) => {
  try {
    const { search } = req.query;
    const query = {};

    if (search && String(search).trim() !== "") {
      query.$or = [
        { name: { $regex: String(search).trim(), $options: "i" } },
        { category: { $regex: String(search).trim(), $options: "i" } },
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

const getLowStockProducts = async (req, res, next) => {
  try {
    const products = await Product.find({
      $expr: { $lte: ["$quantity", "$minStock"] },
    }).sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

const addProduct = async (req, res, next) => {
  try {
    const validation = validateCreateBody(req.body);
    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const payload = toPayload(req.body);

    const product = await Product.create(payload);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const validation = validateUpdateBody(req.body);
    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const payload = toPayload(req.body);

    const product = await Product.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
  getLowStockProducts,
};
