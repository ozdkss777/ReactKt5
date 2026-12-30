import mongoose from "mongoose";

const CosmeticSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
     brand: {
        type: String,
        required: true,
        min: 0
    },
      skinType:{
        type: String,
        required: true,
        trim: true
    },
      price:{
        type: Number,
        required: true,
        trim: true
    },
       images: {
        type: Array,
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: false
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
});

export default mongoose.model("Cosmetic", CosmeticSchema);
// - Cosmetic: id, name, brand, skinType, price, images[], description, categoryId, userId