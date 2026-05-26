const md5 = require(`md5`)
const jwt = require(`jsonwebtoken`)
const akunModel = require(`../models/index`).akun
const secret = `adoptme`

const authenticate = async (request, response) => {
    try {
        let dataLogin = {
            email: request.body.email,
            password: md5(request.body.password)
        }
        
        let dataAkun = await akunModel.findOne({ where: dataLogin })

        if (dataAkun) {

            let payload = JSON.stringify(dataAkun)
            
            let token = jwt.sign(payload, secret)
            
            return response.json({
                success: true,
                logged: true,
                message: `Authentication Success`,
                token: token,
                data: dataAkun
            })
        }

        return response.json({
            success: false,
            logged: false,
            message: `Authentication Failed. Invalid username or password`
        })

    } catch (error) {
        return response.json({
            success: false,
            message: error.message
        })
    }
}

const authorize = (request, response, next) => {
    const authHeader = request.headers.authorization;
    if (authHeader) {
        const token = authHeader.split(' ')[1];
        let verifiedAkun = jwt.verify(token, secret);
        if (!verifiedAkun){
            return response.json({
                 success: false,
                 auth: false,
                 message: `Akun Unauthorized`
            })
        }
        request.user = verifiedAkun;
        next();

    } else {
        return response.json({
             success: false,
             auth: false,
             message: `Akun Unauthorized`
        })
    }
}

module.exports = { authenticate, authorize }