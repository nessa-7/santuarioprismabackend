//son aquellos que van a tener las consultas a los modelos ORMs
//SELECT * FROM Aves WHERE id=1
const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();

const aveService = {
    //metodo para traer todas las aves
    async traerAves(){
        return await prisma.ave.findMany();
    },
    //almacenar las aves uno a uno
    async guardarAves(data){
        return await prisma.ave.create({data})
    },

    async eliminarAve(id){
        return await prisma.ave.delete({
            where: {id:Number(id)}
        })
    }

}
module.exports = aveService;
