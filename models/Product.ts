import mongoose, { Schema } from "mongoose";

const ProductSchema = new Schema(
  {
    category: {
      type: String,
      enum: ["Mobile", "Laptop"],
      required: true,
    },

    brand: {
      type: String,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    ram: String,

    storage: String,

    processor: String,

    display: String,

    rearCamera: String,

    frontCamera: String,

    battery: String,

    charging: String,

    os: String,

    colors: String,

    mrp: Number,

    shopPrice: Number,

    offerPrice: Number,

    stock: {
      type: String,
      enum: ["Available", "Out of Stock"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);