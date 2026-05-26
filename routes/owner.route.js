const express = require(`express`)
const app = express()

app.use(express.json())

const ownerController = require(`../controllers/owner.controller`)
const { authorize } = require("../middlewares/simple-middleware")
const { IsAdmin, IsUser, IsOwner } = require("../middlewares/role-validation")

app.get("/", authorize, IsAdmin, ownerController.getAllOwner)
app.get("/:key", authorize, IsAdmin, ownerController.findOwner)
app.post("/", authorize, IsOwner, ownerController.addOwner)
app.put("/:id", authorize, IsOwner, ownerController.updateOwner)
app.delete("/:id", authorize, IsAdmin, ownerController.deleteOwner)

module.exports = app