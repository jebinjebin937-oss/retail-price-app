import mongoose, { Schema } from "mongoose";

const PriceHistorySchema = new Schema(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    productName: {
      type: String,
      required: true,
    },
    oldShopPrice: Number,
    newShopPrice: Number,
    oldOfferPrice: Number,
    newOfferPrice: Number,
    changedBy: {
      type: String,
      required: true,
    },
    changedByEmail: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.PriceHistory ||
  mongoose.model("PriceHistory", PriceHistorySchema);