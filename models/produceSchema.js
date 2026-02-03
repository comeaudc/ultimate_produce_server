import mongoose from "mongoose";

const produceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true, //Unique auto indexs by default
      message: "Missing Name value",
    },
    category: {
      type: String,
      required: true,
      enum: ["Vegetables", "Fruits"],
      message: "Submitted an incorrect value for category",
    },
    price: {
      type: Number,
      required: true,
    },
    stocked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// Indexes
produceSchema.index({ category: 1, price: -1 });
produceSchema.index({ price: 1 });

// Instance method - called on a single instance of collection. Look at an instance and get all other produce in that category
produceSchema.methods.getCategory = function (cb) {
  return mongoose.model("Produce").find({ category: this.category }, cb);
};

produceSchema.statics.cheaperItems = async function (id) {
  let current = await this.findById(id);

  return this.find({
    price: { $lt: current.price },
    category: current.category,
  });
};

// Static Method - called on the entire collection of objects
produceSchema.statics.priceAbove = function (value) {
  return this.find({ price: { $gt: value } });
};

export default mongoose.model("Produce", produceSchema);
