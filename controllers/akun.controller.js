const akunModel = require(`../models/index`).akun
const md5 = require(`md5`)

const Op = require(`sequelize`).Op

exports.getAllAkun = async (request, response) => {
    let akuns = await akunModel.findAll()
    return response.json({
         success: true,
         data: akuns,
         message: `All akuns have been loaded`
    })
}

exports.findAkun = async (request, response) => {
    let keyword = request.params.key
    let akuns = await akunModel.findAll({
        where: {
            [Op.or]: [
                 { id_akun: { [Op.substring]: keyword } },
                 { email: { [Op.substring]: keyword } },
                 { role: { [Op.substring]: keyword } }
            ]
        }
    })
    return response.json({
        success: true,
        data: akuns,
        message: `All Akuns have been loaded`
 })
}

exports.addAkun = (request, response) => {
    let email = request.body.email;
    if (!email.endsWith('@gmail.com')) {
        return response.json({
            success: false,
            message: "Format email salah! Wajib menggunakan @gmail.com"
        });
    }

    if (request.body.role === 'admin') {
        return response.json({
            success: false,
            message: "Akses Ditolak! Tidak boleh daftar sebagai Admin."
        });
    }

    let newAkun = {
        email: email,
        password: md5(request.body.password),
        role: request.body.role
    };

    akunModel.create(newAkun)
        .then(result => {
            return response.json({ 
                success: true, 
                data: result, 
                message: `Akun ${newAkun.role} berhasil dibuat` 
            });
        })
        .catch(error => {
            return response.json({ 
                success: false, 
                message: error.message 
            });
        });
};

exports.updateAkun = async (request, response) => {
    try {
        let idTarget = request.params.id 
        let idUserLogin = request.user.id_akun 
        let roleUserLogin = request.user.role

        if (idTarget != idUserLogin && roleUserLogin !== "admin") {
            return response.json({
                success: false,
                message: "Kamu tidak punya izin mengubah akun orang lain!"
            })
        }

        let dataAkun = {
            email: request.body.email,
            password: md5(request.body.password),
            role: roleUserLogin === "admin" ? request.body.role : request.user.role
        }

        await akunModel.update(dataAkun, { where: { id_akun: idTarget } })
        return response.json({ success: true, message: "Data akun berhasil diperbarui" })
    } catch (error) {
        return response.json({ success: false, message: error.message })
    }
}

exports.deleteAkun = (request, response) => {
    let id_akun = request.params.id
     
    akunModel.destroy({ where: { id_akun: id_akun } })
        .then(result => {
            return response.json({
                 success: true,
                 message: `Data akun has been deleted`
            })
        })
        .catch(error => {
            return response.json({
                 success: false,
                 message: error.message
            })
        })
}