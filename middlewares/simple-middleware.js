const jwt = require('jsonwebtoken')
const secret = 'adoptme'

const authorize = (request, response, next) => {
    let header = request.headers.authorization
    let token = header && header.split(" ")[1]

    if (token == null) {
        return response.json({ message: "Missing Token" })
    } else {
        jwt.verify(token, secret, (error, decode) => {
            if (error) {
                return response.json({ message: "Invalid Token" })
            } else {
                request.user = decode 
                next()
            }
        })
    }
}

module.exports = {
    authorize
}