const ownerModel = require(`../models/index`).owner
const daerahModel = require(`../models/index`).daerah
const akunModel = require(`../models/index`).akun
const userModel = require(`../models/index`).user
const Op = require(`sequelize`).Op

exports.getAllOwner = async (request, response) => {
    try {
        let owners = await ownerModel.findAll({
            include: [
                { model: daerahModel },
                { model: akunModel }
            ]
        })
        return response.json({
             success: true,
             data: owners,
             message: `All owners have been loaded`
        })
    } catch (error) {
        return response.json({
             success: false,
             message: error.message
        })
    }
}

exports.findOwner = async (request, response) => {
    try {
        let keyword = request.params.key
        let owners = await ownerModel.findAll({
            where: {
                [Op.or]: [
                     { id_owner: { [Op.substring]: keyword } },
                     { nama_owner: { [Op.substring]: keyword } },
                     { tlp_owner: { [Op.substring]: keyword } }
                ]
            },
            include: [
                { model: daerahModel },
                { model: akunModel }
            ]
        })
        return response.json({
            success: true,
            data: owners,
            message: `Filtered owners have been loaded`
        })
    } catch (error) {
        return response.json({
            success: false,
            message: error.message
        })
    }
}

exports.addOwner = async (request, response) => {
    try {
        let id_akun_input = request.body.id_akun

        let cekAkun = await akunModel.findOne({ where: { id_akun: id_akun_input } })
        
        if (!cekAkun) {
            return response.json({
                success: false,
                message: `Data akun tidak ditemukan.`
            })
        }

        if (cekAkun.role !== 'owner') {
            return response.json({
                success: false,
                message: `Gagal! Akun ini memiliki role '${cekAkun.role}', tidak bisa digunakan untuk membuat profil Owner.`
            })
        }

        let cekOwner = await ownerModel.findOne({ where: { id_akun: id_akun_input } })
        if (cekOwner) {
            return response.json({
                success: false,
                message: `Akun ini sudah terdaftar sebagai Owner. 1 Akun hanya bisa dipakai 1 profil.`
            })
        }

        let newOwner = {
             nama_owner: request.body.nama_owner,
             tlp_owner: request.body.tlp_owner,
             id_daerah: request.body.id_daerah,
             id_akun: id_akun_input
        }
        
        let result = await ownerModel.create(newOwner)
        return response.json({
             success: true,
             data: result,
             message: `New owner has been inserted`
        })

    } catch (error) {
        return response.json({
             success: false,
             message: error.message
        })
    }
}

exports.updateOwner = async (request, response) => {
    try {
        let id_owner = request.params.id;
        let result = await ownerModel.findOne({ where: { id_owner: id_owner } });
        if (!result) {
            return response.json({
                success: false,
                message: `Data Owner dengan ID ${id_owner} tidak ditemukan.`
            });
        }

        let dataOwner = {
            nama_owner: request.body.nama_owner,
            tlp_owner: request.body.tlp_owner,
            id_daerah: request.body.id_daerah
        };

        await ownerModel.update(dataOwner, { where: { id_owner: id_owner } });

        return response.json({
            success: true,
            message: `Data owner has been updated successfully`
        });

    } catch (error) {
        return response.json({
            success: false,
            message: error.message
        });
    }
}

exports.deleteOwner = (request, response) => {
    let id_owner = request.params.id
     
    ownerModel.destroy({ where: { id_owner: id_owner } })
        .then(result => {
            return response.json({
                 success: true,
                 message: `Data owner has been deleted`
            })
        })
        .catch(error => {
            return response.json({
                 success: false,
                 message: error.message
            })
        })
}