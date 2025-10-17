const express = require('express')
const router = express.Router()

router.get('/category', (req, res) => {
    res.send("Hello, category router endpoint")
})
router.get('/category/id', (req, res) => {
    const id = req.params.id
    res.send(`Hello, category router by ID ${id} endpoint`)
})

router.post('/category', (req, res) => {
    try {

        res.status(200).send("Hello,category Post endpoint")

    }catch (err) {
        console.log(err)
    }
})

router.put('/category/:id', (req, res) => {
    try {
        const id = req.params.id
        res.status(200).send(`Hello,category Edit by ID ${id} endpoint`)

    }catch (err) {
        console.log(err)
    }
})

router.delete('/category/:id', (req, res) => {
    try {
        const id = req.params.id
        res.status(200).send(`Hello,category delete by ID ${id} endpoint`)

    }catch (err) {
        console.log(err)
    }
})

module.exports = router