const express = require(`express`)

const app = express()

app.use(express.json())

const daerahController = require(`../controllers/daerah.controller`)

app.get("/", daerahController.getAllDaerah)

app.get("/:key", daerahController.findDaerah)

app.post("/", daerahController.addDaerah)

app.put("/:id", daerahController.updateDaerah)

app.delete("/:id", daerahController.deleteDaerah)

module.exports = app