const Sequelize = require("sequelize");

const sequelize = new Sequelize(
    "padaria",
    "root",
    "root",
    {
    host:"localhost",
    dialect:"mysql",
    
});


sequelize.authenticate().then(()=>{
    console.log("conexão bem sucedida")
}).catch((error)=>{
    console.log("erro ao se conectar ai banco de dados" + error)
})




module.exports = {
      sequelize,
      Sequelize
}