const express = require("express");
const {
  addProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
  getLowStockProducts,
} = require("../controllers/productController");

const router = express.Router();

router.get("/low-stock", getLowStockProducts);
router.route("/").get(getAllProducts).post(addProduct);
router.route("/:id").put(updateProduct).delete(deleteProduct);

module.exports = router;
