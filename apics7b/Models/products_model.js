const mongoose = require('mongoose')
const productSchema =mongoose.Schema(
    {
        proid: Number,
        proname: String,
        qty: Number,
        imprice: Number,
        saleprice: Number,
        level: Number
    }, {timestamps:true}
)
module.exports=mongoose.model("products",productSchema)