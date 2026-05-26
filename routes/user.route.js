const express = require(`express`)
const app = express()

app.use(express.json())

const userController = require(`../controllers/user.controller`)
const { authorize } = require("../middlewares/simple-middleware")
const { IsAdmin, IsUser, IsOwner } = require("../middlewares/role-validation")

app.get("/", authorize, IsAdmin, userController.getAllUser)
app.get("/:key", authorize, IsAdmin, userController.findUser)
app.post("/", authorize, IsUser, userController.addUser)
app.put("/:id", authorize, IsUser, userController.updateUser)
app.delete("/:id", authorize, IsAdmin, userController.deleteUser)

module.exports = app