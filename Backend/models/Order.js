import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: String,
  phone: String,
  address: String,
  paymentMethod: String,

  items: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      },
      name: String,
      price: Number,
      quantity: Number,
      image: String
    }
  ],

  total: Number,

  createdAt: {
    type: Date,
    default: Date.now
  },

  status: {
    type: String,
    default: "Processing"
  }
});

export default mongoose.model("Order", orderSchema);