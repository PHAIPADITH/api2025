const express = require('express')
const router = express.Router()
const { read,ListData,SaveData,UpdateData,DeleteData } =require('../Controller/products_controller')

router.get('/product', ListData)
router.get('/product/:id', read)
router.post('/product', SaveData)
router.put('/product/:id', UpdateData)
router.delete('/product/:id', DeleteData)

module.exports = router