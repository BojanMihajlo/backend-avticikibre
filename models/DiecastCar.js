import mongoose from "mongoose";

const DiecastCarSchema = new mongoose.Schema(
  {
    model: {
      type: String,
      required: [true, "Model is required"],
      trim: true
    },

    description: {
      mk: {
        type: String,
        default: "",
        trim: true
      },
      en: {
        type: String,
        default: "",
        trim: true
      }
    },

    limited: {
      type: Boolean,
      default: false
    },

    images: {
      type: [String],
      required: [true, "At least one image is required"],
      validate: {
        validator: function (arr) {
          return arr.length > 0;
        },
        message: "There must be at least one image"
      }
    }
  },
  { 
    timestamps: true,
    collection: "diecastCars" // explicit collection name
  }
);

export default mongoose.model("DiecastCar", DiecastCarSchema);
