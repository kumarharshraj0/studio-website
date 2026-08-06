
const Category = require("../../models/Category");
const Brand = require("../../models/Brand");

const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({});
    res.status(200).json({ success: true, data: categories });
  } catch (error) { res.status(500).json({ success: false, message: "Error" }); }
};

const addCategory = async (req, res) => {
  try {
    const { name, id, image } = req.body;
    const newCategory = new Category({ name, id, image });
    await newCategory.save();
    res.status(201).json({ success: true, data: newCategory });
  } catch (error) { res.status(500).json({ success: false, message: "Error" }); }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, image } = req.body;
    const updated = await Category.findOneAndUpdate({ id }, { name, image }, { new: true });
    res.status(200).json({ success: true, data: updated });
  } catch (error) { res.status(500).json({ success: false, message: "Error" }); }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await Category.findOneAndDelete({ id });
    res.status(200).json({ success: true, message: "Deleted" });
  } catch (error) { res.status(500).json({ success: false, message: "Error" }); }
};

const getBrands = async (req, res) => {
  try {
    const brands = await Brand.find({});
    res.status(200).json({ success: true, data: brands });
  } catch (error) { res.status(500).json({ success: false, message: "Error" }); }
};

const addBrand = async (req, res) => {
  try {
    const { name, id, image } = req.body;
    const newBrand = new Brand({ name, id, image });
    await newBrand.save();
    res.status(201).json({ success: true, data: newBrand });
  } catch (error) { res.status(500).json({ success: false, message: "Error" }); }
};

const updateBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, image } = req.body;
    const updated = await Brand.findOneAndUpdate({ id }, { name, image }, { new: true });
    res.status(200).json({ success: true, data: updated });
  } catch (error) { res.status(500).json({ success: false, message: "Error" }); }
};

const deleteBrand = async (req, res) => {
  try {
    const { id } = req.params;
    await Brand.findOneAndDelete({ id });
    res.status(200).json({ success: true, message: "Deleted" });
  } catch (error) { res.status(500).json({ success: false, message: "Error" }); }
};

module.exports = { getCategories, addCategory, updateCategory, deleteCategory, getBrands, addBrand, updateBrand, deleteBrand };
