const express = require(`express`)
const app = express()
app.use(express.json())

const { authorize } = require("../middlewares/simple-middleware")
const { IsAdmin, IsUser, IsOwner } = require("../middlewares/role-validation")
const { validateAkun } = require("../middlewares/akun-validation")
const akunController = require(`../controllers/akun.controller`)

app.post("/register", akunController.addAkun)
app.get("/", authorize, IsAdmin, akunController.getAllAkun)
app.get("/:key", authorize, IsAdmin, akunController.findAkun)
app.put("/:id", authorize, validateAkun, akunController.updateAkun)
app.delete("/:id", authorize, IsAdmin, akunController.deleteAkun)

module.exports = app