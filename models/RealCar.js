import mongoose from "mongoose";

const RealCarSchema = new mongoose.Schema(
  {
    brand: {
      type: String,
      required: [true, "Brand is required"],
      trim: true
    },

    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },

    year: {
      type: Number,
      required: [true, "Year is required"],
      min: [1886, "Year must be 1886 or later"], // првиот автомобил е направен 1886
    },

    engine: {
      type: String,
      trim: true,
      default: ""
    },

    power: {
      type: Number,
      min: [0, "Power must be positive"],
      default: 0
    },

    topSpeed: {
      type: String,
      trim: true,
      default: ""
    },

    image: {
      type: String,
      required: [true, "Image is required"],
      trim: true
    },

    releasedAt: {
      type: Date,
      default: Date.now
    }
  },
  { 
    timestamps: true,
    collection: "realCars" // explicit collection name
  }
);

export default mongoose.model("RealCar", RealCarSchema);

