const aveService = require('../services/avesService');

const avesController = {
    async traerAves(req, res){
        const avecillas = await aveService.traerAves();
        res.json(avecillas);
    },
    async createAve(req, res){
        const nuevo = req.body;
        const nuevaave = await aveService.guardarAves(nuevo);
        res.json({mensaje: "Ave creada", ave: nuevaave});
    }
}
module.exports = avesController;