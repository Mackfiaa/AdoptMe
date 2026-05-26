const daerahModel = require(`../models/index`).daerah 
const Op = require(`sequelize`).Op

exports.getAllDaerah = async (request, response) => {
    let daerahs = await daerahModel.findAll()
    return response.json({
         success: true,
         data: daerahs,
         message: `All daerah have been loaded`
    })
}

exports.findDaerah = async (request, response) => {
    let keyword = request.params.key
    let daerahs = await daerahModel.findAll({
        where: {
            [Op.or]: [
                 { id_daerah: { [Op.substring]: keyword } },
                 { nama_kota: { [Op.substring]: keyword } },
                 { provinsi: { [Op.substring]: keyword } }
            ]
        }
    })
    return response.json({
         success: true,
         data: daerahs,
         message: `Filtered daerah have been loaded`
    })
}

exports.addDaerah = (request, response) => {
    let newDaerah = {
         nama_kota: request.body.nama_kota,
         provinsi: request.body.provinsi
    }
    daerahModel.create(newDaerah)
        .then(result => {
            return response.json({
                 success: true,
                 data: result,
                 message: `New daerah has been inserted`
            })
        })
        .catch(error => {
            return response.json({
                 success: false,
                 message: error.message
            })
        })
}

exports.updateDaerah = (request, response) => {
    let dataDaerah = {
         nama_kota: request.body.nama_kota,
         provinsi: request.body.provinsi
    }

    let id_daerah = request.params.id

    daerahModel.update(dataDaerah, { where: { id_daerah : id_daerah } })
        .then(result => {
            return response.json({
                 success: true,
                 message: `Data daerah has been updated`
            })
        })
        .catch(error => {
            return response.json({
                 success: false,
                 message: error.message
            })
        })
}

exports.deleteDaerah = (request, response) => {
    let id_daerah = request.params.id
     
    daerahModel.destroy({ where: { id_daerah: id_daerah } })
        .then(result => {
            return response.json({
                 success: true,
                 message: `Data daerah has been deleted`
            })
        })
        .catch(error => {
            return response.json({
                 success: false,
                 message: error.message
            })
        })
}