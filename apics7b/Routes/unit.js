const express = require('express')
const router = express.Router()

router.get('/unit', (req, res) => {
    res.send("Hello, unit router endpoint")
})
router.get('/unit/id', (req, res) => {
    const id = req.params.id
    res.send(`Hello, unit router by ID ${id} endpoint`)
})

router.post('/unit', (req, res) => {
    try {

        res.status(200).send("Hello,unit Post endpoint")

    }catch (err) {
        console.log(err)
    }
})

router.put('/unit/:id', (req, res) => {
    try {
        const id = req.params.id
        res.status(200).send(`Hello,unit Edit by ID ${id} endpoint`)

    }catch (err) {
        console.log(err)
    }
})

router.delete('/unit/:id', (req, res) => {
    try {
        const id = req.params.id
        res.status(200).send(`Hello,unit delete by ID ${id} endpoint`)

    }catch (err) {
        console.log(err)
    }
})

module.exports = router