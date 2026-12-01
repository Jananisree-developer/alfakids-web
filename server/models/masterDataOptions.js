const mongoose = require("mongoose");
const { Schema } = mongoose;

// 1. Category Schema (Bank, State, Gender, Metal...)
const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

// 2. Option Schema (HDFC, ICICI, SBI...)
const optionSchema = new Schema(
  {
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "MasterDataCategory",
      required: true,
    },
    label: {
      type: String,
      required: true,
      trim: true,
    },
    value: {
      type: String,
      required: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

// Prevent duplicate option value inside the same category
optionSchema.index({ categoryId: 1, value: 1 }, { unique: true });

const Category =
  mongoose.models.MasterDataCategory ||
  mongoose.model(
    "MasterDataCategory",
    categorySchema,
    "master_data_categories",
  );

const Option =
  mongoose.models.MasterDataOption ||
  mongoose.model("MasterDataOption", optionSchema, "master_data_options");

module.exports = { Category, Option };
