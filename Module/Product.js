import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
   productId: {
    type : String,
    required : true,
    unique : true
    },

    productName : {
        type : String,
        required : true
    },

    altNames: {
        type : [String],
        default : []
    },

    labelledPrice: {
        type : Number,
        required : true
    },

    image: {
        type : [String],
        default : ["/default product.jpg"]
    },

    description: {
        type : String,
        required : true
    },

    stock: {
        type : Number,
        default : 0
    },

    isAvailable: {
        type : Boolean,
        required : true
    },

    category : {
        type : String,
        required : true,
        default : "cosmetics"
    }

})

const Product = mongoose.model("Product", productSchema)

export default Product;
  