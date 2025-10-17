const products =require('../Models/products_model')

exports.read = async (req, res) => {
    try {
        const id =req.params.id
        const itmdata =await products.findOne({proid:id})
        res.send(`${itmdata}`)
        
    } catch (err) {
        console.log('Server error :'+err)
    }
}
exports.ListData = async (req, res) => {
    try {
        const data =await products.find({})
        
        res.send(`${data}`)

    } catch (err) {
        console.log('Server error :'+err)
    }
}
exports.SaveData = async (req, res) => {
    try {
        console.log(req.body)
        const saveproduct =await products(req.body).save()
        res.send(`Controller Save data endpoint`)

    } catch (err) {
        console.log('Server error :'+err)
    }
}
exports.UpdateData = async (req, res) => {
    try {
        const id = req.params.id
        const updatedata =await products.findOneAndUpdate({proid:id},req.body, {new:true});
        res.send(`${updatedata}`)

    } catch (err) {
        console.log('Server error :'+err)
    }
}
exports.DeleteData = async (req, res) => {
    try {
        const id = req.params.id
        const deletedata =await products.findOneDelete({proid:id});
        res.send(` ${deletedata} `)

    } catch (err) {
        console.log('Server error :'+err)
    }
}