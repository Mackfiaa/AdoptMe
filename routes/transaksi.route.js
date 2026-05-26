const express = require(`express`)
const app = express()

app.use(express.json())

const transaksiController = require(`../controllers/transaksi.controller`)
const { authorize } = require("../middlewares/simple-middleware")
const { IsAdmin, IsOwner, IsUser } = require("../middlewares/role-validation")

app.get("/", authorize, IsOwner, IsAdmin, transaksiController.getAllTransaksi)
app.get("/:id", authorize, IsOwner, IsAdmin, transaksiController.getDetailTransaksi)
app.get("/search/:key", authorize, IsOwner, IsAdmin, transaksiController.findTransaksi)
app.post("/", authorize, IsUser, transaksiController.addTransaksi)
app.put("/:id", authorize, IsOwner, transaksiController.updateTransaksi)
app.delete("/:id", authorize, IsAdmin, transaksiController.deleteTransaksi)

module.exports = app