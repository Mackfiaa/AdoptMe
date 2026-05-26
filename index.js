const express = require(`express`)

const app = express()

const PORT = 8000

const cors = require(`cors`)

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(__dirname))

const akunRoute = require(`./routes/akun.route`)
const userRoute = require(`./routes/user.route`)
const ownerRoute = require(`./routes/owner.route`)
const daerahRoute = require(`./routes/daerah.route`)
const hewanRoute = require(`./routes/hewan.route`)
const transaksiRoute = require(`./routes/transaksi.route`)
const authRoute = require(`./routes/auth.route`)

app.use(`/akun`, akunRoute)
app.use(`/user`, userRoute)
app.use(`/owner`, ownerRoute)
app.use(`/daerah`, daerahRoute)
app.use(`/hewan`, hewanRoute)
app.use(`/transaksi`, transaksiRoute)
app.use(`/auth`, authRoute)

app.listen(PORT, () => {
    console.log(`Server run on port ${PORT}`)
})