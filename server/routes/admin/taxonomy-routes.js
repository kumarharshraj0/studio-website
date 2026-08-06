
const express = require("express");
const { getCategories, addCategory, updateCategory, deleteCategory, getBrands, addBrand, updateBrand, deleteBrand } = require("../../controllers/admin/taxonomy-controller");

const router = express.Router();
router.get("/categories", getCategories);
router.post("/categories", addCategory);
router.put("/categories/:id", updateCategory);
router.delete("/categories/:id", deleteCategory);

router.get("/brands", getBrands);
router.post("/brands", addBrand);
router.put("/brands/:id", updateBrand);
router.delete("/brands/:id", deleteBrand);

module.exports = router;
