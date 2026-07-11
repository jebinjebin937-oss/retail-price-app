import mongoose, { Schema } from "mongoose";

const ProductSchema = new Schema(
  {
    category: {
      type: String,
      required: true,
    },

    brand: {
      type: String,
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    specs: {
      type: String,
      default: "",
    },

    mrp: {
      type: Number,
      required: true,
    },

    shopPrice: {
      type: Number,
      required: true,
    },

    offerPrice: {
      type: Number,
      default: 0,
    },

    stock: {
      type: String,
      enum: ["Available", "Out of Stock"],
      default: "Available",
    },

    productCode: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);