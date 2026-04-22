import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    userId: String,
    items: [
      {
        productId: String,
        quantity: Number
      }
    ]
  },
  {
    timestamps: true
  }
);

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;