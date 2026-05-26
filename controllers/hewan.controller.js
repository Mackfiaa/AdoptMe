const hewanModel = require(`../models/index`).hewan
const ownerModel = require(`../models/index`).owner
const daerahModel = require(`../models/index`).daerah
const Op = require(`sequelize`).Op
const fs = require('fs')
const path = require('path')

exports.getAllHewan = async (request, response) => {
    try {
        let hewans = await hewanModel.findAll({
            include: [
                {
                    model: ownerModel,
                    include: [
                        { model: daerahModel }
                    ]
                }
            ]
        })
        return response.json({
            success: true,
            data: hewans,
            message: `All animals have been loaded`
        })
    } catch (error) {
        return response.json({
            success: false,
            message: error.message
        })
    }
}

exports.findHewan = async (request, response) => {
    try {
        let keyword = request.params.key.toLowerCase();

        let hewans = await hewanModel.findAll({
            include: [
                {
                    model: ownerModel,
                    as: "owner",
                    include: [
                        { 
                            model: daerahModel,
                            as: "daerah"
                        }
                    ]
                }
            ]
        });

        let filteredHewans = hewans.filter(h => {
            const matchHewan = 
                (h.nama_hewan && h.nama_hewan.toLowerCase().includes(keyword)) ||
                (h.kategori_hewan && h.kategori_hewan.toLowerCase().includes(keyword)) ||
                (h.ras && h.ras.toLowerCase().includes(keyword));

            const matchLokasi = 
                h.owner && h.owner.daerah && (
                    (h.owner.daerah.nama_kota && h.owner.daerah.nama_kota.toLowerCase().includes(keyword)) ||
                    (h.owner.daerah.provinsi && h.owner.daerah.provinsi.toLowerCase().includes(keyword)));

            return matchHewan || matchLokasi;
        });

        return response.json({
            success: true,
            data: filteredHewans,
            message: `Pencarian '${keyword}' berhasil ditemukan.`
        });

    } catch (error) {
        return response.json({
            success: false,
            message: error.message
        });
    }
};

exports.addHewan = async (request, response) => {
    try {
        let id_owner_input = request.body.id_owner
        let cekOwner = await ownerModel.findOne({ where: { id_owner: id_owner_input } })
        
        if (!cekOwner) {
            return response.json({
                success: false,
                message: `Gagal! Data Owner dengan ID tersebut tidak ditemukan.`
            })
        }

        if (!request.file) {
            return response.json({
                success: false,
                message: `Foto hewan wajib diupload!`
            })
        }

        let newHewan = {
             nama_hewan: request.body.nama_hewan,
             kategori_hewan: request.body.kategori_hewan,
             foto: request.file.filename, 
             jenis_kelamin: request.body.jenis_kelamin,
             ras: request.body.ras,
             deskripsi: request.body.deskripsi,
             status_adopsi: request.body.status_adopsi || 'tersedia',
             id_owner: id_owner_input
        }
        
        let result = await hewanModel.create(newHewan)
        return response.json({
             success: true,
             data: result,
             message: `New animal has been inserted`
        })

    } catch (error) {
        return response.json({
             success: false,
             message: error.message
        })
    }
}

exports.updateHewan = async (request, response) => {
    try {
        let id_hewan = request.params.id

        let dataHewan = {
             nama_hewan: request.body.nama_hewan,
             kategori_hewan: request.body.kategori_hewan,
             jenis_kelamin: request.body.jenis_kelamin,
             ras: request.body.ras,
             deskripsi: request.body.deskripsi,
             status_adopsi: request.body.status_adopsi,
             id_owner: request.body.id_owner
        }

        if (request.file) {
            let selectedHewan = await hewanModel.findOne({ where: { id_hewan: id_hewan } })
            let oldFileName = selectedHewan.foto

            let pathFile = path.join(__dirname, `../public/foto_hewan`, oldFileName)
            if (fs.existsSync(pathFile)) {
                fs.unlinkSync(pathFile)
            }

            dataHewan.foto = request.file.filename 
        }

        await hewanModel.update(dataHewan, { where: { id_hewan : id_hewan } })
        return response.json({
                success: true,
                message: `Data animal has been updated`
        })
    } catch (error) {
        return response.json({
            success: false,
            message: error.message
        })
    }
}

exports.deleteHewan = async (request, response) => {
    try {
        let id_hewan = request.params.id
        
        let selectedHewan = await hewanModel.findOne({ where: { id_hewan: id_hewan } })
        
        if(selectedHewan) {
            let oldFileName = selectedHewan.foto
            let pathFile = path.join(__dirname, `../public/foto_hewan`, oldFileName)

            if (fs.existsSync(pathFile)) {
                fs.unlinkSync(pathFile)
            }
        }

        await hewanModel.destroy({ where: { id_hewan: id_hewan } })
        return response.json({
                success: true,
                message: `Data animal and photo have been deleted`
        })
    } catch (error) {
        return response.json({
                success: false,
                message: error.message
        })
    }
}