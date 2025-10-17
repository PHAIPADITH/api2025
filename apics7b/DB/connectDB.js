const mongoose = require('mongoose')

const DBconnect = async () => {
    try {
        const con =await mongoose.connect('mongodb://localhost:27017/dbcs7b')
        console.log("MongoDB connected....")
    } catch (err) {
        console.log(err)
    }
}
module.exports=DBconnect