const userModel = require(`../models/index`).user
const daerahModel = require(`../models/index`).daerah
const akunModel = require(`../models/index`).akun
const ownerModel = require(`../models/index`).owner
const Op = require(`sequelize`).Op

exports.getAllUser = async (request, response) => {
    try {
        let users = await userModel.findAll({
            include: [
                { model: daerahModel },
                { model: akunModel }
            ]
        })
        return response.json({
             success: true,
             data: users,
             message: `All users have been loaded`
        })
    } catch (error) {
        return response.json({
             success: false,
             message: error.message
        })
    }
}

exports.findUser = async (request, response) => {
    try {
        let keyword = request.params.key
        let users = await userModel.findAll({
            where: {
                [Op.or]: [
                     { id_user: { [Op.substring]: keyword } },
                     { nama_user: { [Op.substring]: keyword } },
                     { tlp_user: { [Op.substring]: keyword } }
                ]
            },
            include: [
                { model: daerahModel },
                { model: akunModel }
            ]
        })
        return response.json({
            success: true,
            data: users,
            message: `Filtered users have been loaded`
        })
    } catch (error) {
        return response.json({
            success: false,
            message: error.message
        })
    }
}

exports.addUser = async (request, response) => {
    try {
        let id_akun_input = request.body.id_akun

        let cekAkun = await akunModel.findOne({ where: { id_akun: id_akun_input } })
        
        if (!cekAkun) {
            return response.json({
                success: false,
                message: `Data akun tidak ditemukan.`
            })
        }

        if (cekAkun.role !== 'user') {
            return response.json({
                success: false,
                message: `Gagal! Akun ini memiliki role '${cekAkun.role}', tidak bisa digunakan untuk membuat profil User.`
            })
        }

        let cekUser = await userModel.findOne({ where: { id_akun: id_akun_input } })
        if (cekUser) {
            return response.json({
                success: false,
                message: `Akun ini sudah terdaftar sebagai User.`
            })
        }

        let newUser = {
             nama_user: request.body.nama_user,
             tlp_user: request.body.tlp_user,
             id_daerah: request.body.id_daerah,
             id_akun: id_akun_input
        }
        
        let result = await userModel.create(newUser)
        return response.json({
             success: true,
             data: result,
             message: `New user has been inserted`
        })

    } catch (error) {
        return response.json({
             success: false,
             message: error.message
        })
    }
}

exports.updateUser = (request, response) => {
    let dataUser = {
         nama_user: request.body.nama_user,
         tlp_user: request.body.tlp_user,
         id_daerah: request.body.id_daerah,
         id_akun: request.body.id_akun
    }

    let id_user = request.params.id

    userModel.update(dataUser, { where: { id_user : id_user } })
        .then(result => {
            return response.json({
                 success: true,
                 message: `Data user has been updated`
            })
        })
        .catch(error => {
            return response.json({
                 success: false,
                 message: error.message
            })
        })
}

exports.deleteUser = (request, response) => {
    let id_user = request.params.id
     
    userModel.destroy({ where: { id_user: id_user } })
        .then(result => {
            return response.json({
                 success: true,
                 message: `Data user has been deleted`
            })
        })
        .catch(error => {
            return response.json({
                 success: false,
                 message: error.message
            })
        })
}