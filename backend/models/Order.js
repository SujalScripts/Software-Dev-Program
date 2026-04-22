import mongoose from "mongoose";


const orderSchema = new mongoose.Schema(
  {
    userId: String,
    products: [
      {
        productId: String,
        quantity: Number
      }
    ],
    totalAmount: Number,
    status: {
      type: String,
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;