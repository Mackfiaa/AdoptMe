const express = require('express')
const app = express()
const multer = require('multer')
const path = require('path')

const hewanController = require('../controllers/hewan.controller')
const { authorize } = require("../middlewares/simple-middleware")
const { IsAdmin, IsUser, IsOwner } = require("../middlewares/role-validation") 

const storage = multer.diskStorage({
    destination: (request, file, callback) => {
        callback(null, './foto')
    },
    filename: (request, file, callback) => {
        const extension = path.extname(file.originalname)
        const uniqueName = `image-${Date.now()}${extension}`
        callback(null, uniqueName)
    }
})

const upload = multer({
    storage: storage,
    limits: { fileSize: 2 * 1024 * 1024 }, 
    fileFilter: (request, file, callback) => {
        const allowedTypes = /jpeg|jpg|png/
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
        if(extname) {
            return callback(null, true)
        } else {
            return callback(new Error('Hanya diperbolehkan format gambar JPG/PNG!'))
        }
    }
})

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get(`/`, hewanController.getAllHewan)
app.get(`/:key`, hewanController.findHewan)
app.post(`/`, authorize, IsOwner, upload.single('foto'), hewanController.addHewan)
app.put(`/:id`, authorize, IsOwner, upload.single('foto'), hewanController.updateHewan)
app.delete(`/:id`, authorize, IsOwner, hewanController.deleteHewan)

module.exports = app