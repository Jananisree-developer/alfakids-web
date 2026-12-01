const express = require("express");
const router = express.Router();
const { Category, Option } = require("../models/masterDataOptions");

/* =========================================================
   CATEGORY APIS
========================================================= */

// Create Category
router.post("/category/create", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name?.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Enter category name" });
    }

    const code = name.trim().toUpperCase().replace(/\s+/g, "_");
    const data = await Category.create({ name: name.trim(), code });
    res.json({ success: true, message: "Category created", data });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.code === 11000 ? "Category already exists" : err.message,
    });
  }
});

// List Categories
router.post("/category/list", async (req, res) => {
  try {
    const data = await Category.find().sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Update Category
router.post("/category/update", async (req, res) => {
  try {
    const { id, name } = req.body;
    if (!name?.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Enter category name" });
    }

    const data = await Category.findByIdAndUpdate(
      id,
      { name: name.trim() },
      { new: true },
    );
    res.json({ success: true, message: "Category updated", data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Toggle Category Active/Inactive
router.post("/category/toggle-status", async (req, res) => {
  try {
    const category = await Category.findById(req.body.id);
    if (!category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found" });
    }

    category.isActive = !category.isActive;
    await category.save();

    res.json({
      success: true,
      message: category.isActive ? "Activated" : "Deactivated",
      data: category,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Delete Category + Child Options
router.post("/category/delete", async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.body.id);
    await Option.deleteMany({ categoryId: req.body.id });
    res.json({ success: true, message: "Category deleted" });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* =========================================================
   OPTION APIS
========================================================= */

// Create Option
router.post("/option/create", async (req, res) => {
  try {
    const { categoryId, label } = req.body;
    if (!categoryId) {
      return res
        .status(400)
        .json({ success: false, message: "Category ID is required" });
    }
    if (!label?.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Enter option name" });
    }

    const value = label.trim().toUpperCase().replace(/\s+/g, "_");
    const data = await Option.create({
      categoryId,
      label: label.trim(),
      value,
    });

    res.json({ success: true, message: "Option created", data });
  } catch (err) {
    res.status(400).json({
      success: false,
      message:
        err.code === 11000
          ? "Option already exists in this category"
          : err.message,
    });
  }
});

// List Options for a Category
router.post("/option/list", async (req, res) => {
  try {
    const data = await Option.find({ categoryId: req.body.categoryId }).sort({
      createdAt: 1,
    });
    res.json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Update Option
router.post("/option/update", async (req, res) => {
  try {
    const { id, label } = req.body;
    if (!label?.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Enter option name" });
    }

    const data = await Option.findByIdAndUpdate(
      id,
      { label: label.trim() },
      { new: true },
    );
    res.json({ success: true, message: "Option updated", data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Toggle Option Active/Inactive
router.post("/option/toggle-status", async (req, res) => {
  try {
    const option = await Option.findById(req.body.id);
    if (!option) {
      return res
        .status(404)
        .json({ success: false, message: "Option not found" });
    }

    option.isActive = !option.isActive;
    await option.save();

    res.json({
      success: true,
      message: option.isActive ? "Activated" : "Deactivated",
      data: option,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Delete Option
router.post("/option/delete", async (req, res) => {
  try {
    await Option.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Option deleted" });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* =========================================================
   DROPDOWN API (Used by form select inputs)
========================================================= */

router.post("/dropdown/get", async (req, res) => {
  try {
    const category = await Category.findOne({
      code: String(req.body.code).trim().toUpperCase(),
      isActive: true,
    });

    const data = category
      ? await Option.find({ categoryId: category._id, isActive: true })
          .sort({ createdAt: 1 })
          .select("label value -_id")
      : [];

    res.json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
