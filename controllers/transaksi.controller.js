const transaksiModel = require(`../models/index`).transaksi
const hewanModel = require(`../models/index`).hewan
const userModel = require(`../models/index`).user
const Op = require(`sequelize`).Op

exports.getAllTransaksi = async (request, response) => {
    try {
        let transaksis = await transaksiModel.findAll({
            include: [
                { model: hewanModel },
                { model: userModel }
            ]
        })
        return response.json({
             success: true,
             data: transaksis,
             message: `All transactions have been loaded`
        })
    } catch (error) {
        return response.json({
             success: false,
             message: error.message
        })
    }
}

exports.getDetailTransaksi = async (request, response) => {
    try {
        let id_transaksi = request.params.id
        let result = await transaksiModel.findOne({
            where: { id_transaksi: id_transaksi },
            include: [
                { model: hewanModel },
                { model: userModel }
            ]
        })

        if (!result) {
            return response.json({
                success: false,
                message: `Data transaksi dengan id ${id_transaksi} tidak ditemukan`
            })
        }

        return response.json({
            success: true,
            data: result,
            message: `Transaction detail has been loaded`
        })
    } catch (error) {
        return response.json({
            success: false,
            message: error.message
        })
    }
}

exports.findTransaksi = async (request, response) => {
    try {
        let keyword = request.params.key
        let transaksis = await transaksiModel.findAll({
            where: {
                [Op.or]: [
                     { status_transaksi: { [Op.substring]: keyword } },
                     { pesan_adopter: { [Op.substring]: keyword } }
                ]
            },
            include: [
                { model: hewanModel },
                { model: userModel }
            ]
        })
        return response.json({
            success: true,
            data: transaksis,
            message: `Filtered transactions have been loaded`
        })
    } catch (error) {
        return response.json({
            success: false,
            message: error.message
        })
    }
}

exports.addTransaksi = async (request, response) => {
    try {
        let id_user_input = request.body.id_user
        let id_hewan_input = request.body.id_hewan

        let cekUser = await userModel.findOne({ where: { id_user: id_user_input } })
        if (!cekUser) {
            return response.json({
                success: false,
                message: `Gagal! Data User tidak ditemukan.`
            })
        }

        let cekHewan = await hewanModel.findOne({ where: { id_hewan: id_hewan_input } })
        if (!cekHewan) {
            return response.json({
                success: false,
                message: `Gagal! Data Hewan tidak ditemukan.`
            })
        }

        if (cekHewan.status_adopsi !== 'tersedia') {
            return response.json({
                success: false,
                message: `Maaf, hewan ini sudah diadopsi atau tidak tersedia.`
            })
        }

        let newTransaksi = {
             id_hewan: id_hewan_input,
             id_user: id_user_input,
             tanggal_pengajuan: new Date(), 
             pesan_adopter: request.body.pesan_adopter,
             status_transaksi: request.body.status_transaksi || 'menunggu'
        }
        
        let result = await transaksiModel.create(newTransaksi)
        return response.json({
             success: true,
             data: result,
             message: `New transaction has been inserted`
        })

    } catch (error) {
        return response.json({
             success: false,
             message: error.message
        })
    }
}

exports.updateTransaksi = async (request, response) => {
    try {
        let id_transaksi = request.params.id
        
        // Cek apakah body ada isinya
        if (!request.body || Object.keys(request.body).length === 0) {
            return response.json({
                success: false,
                message: `Body request kosong! Pastikan kirim data lewat x-www-form-urlencoded.`
            })
        }

        let id_owner_request = request.body.id_owner 

        if (!id_owner_request) {
            return response.json({
                success: false,
                message: `Akses ditolak! id_owner tidak boleh kosong.`
            })
        }

        let cekTransaksi = await transaksiModel.findOne({ where: { id_transaksi: id_transaksi } })

        if (!cekTransaksi) {
            return response.json({ success: false, message: `Transaksi tidak ditemukan.` })
        }

        let cekHewan = await hewanModel.findOne({ where: { id_hewan: cekTransaksi.id_hewan } })

        if (!cekHewan) {
            return response.json({ success: false, message: `Hewan tidak ditemukan.` })
        }

        if (cekHewan.id_owner != id_owner_request) {
            return response.json({
                success: false,
                message: `Anda bukan pemilik hewan ini! (Owner ID di DB: ${cekHewan.id_owner}, Input anda: ${id_owner_request})`
            })
        }

        let dataTransaksi = {
             status_transaksi: request.body.status_transaksi,
             pesan_adopter: request.body.pesan_adopter
        }

        await transaksiModel.update(dataTransaksi, { where: { id_transaksi : id_transaksi } })

        if (request.body.status_transaksi === 'disetujui') {
            await hewanModel.update(
                { status_adopsi: 'diadopsi' }, 
                { where: { id_hewan: cekTransaksi.id_hewan } } 
            )
        }

        return response.json({
                success: true,
                message: `Status transaksi berhasil diupdate!`
        })
    } catch (error) {
        return response.json({ success: false, message: error.message })
    }
}

exports.deleteTransaksi = async (request, response) => {
    try {
        let id_transaksi = request.params.id
        
        await transaksiModel.destroy({ where: { id_transaksi: id_transaksi } })
        return response.json({
             success: true,
             message: `Transaction data has been deleted`
        })
    } catch (error) {
        return response.json({
             success: false,
             message: error.message
        })
    }
}