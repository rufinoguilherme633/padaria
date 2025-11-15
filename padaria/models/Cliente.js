const {Sequelize, sequelize} = require("../database/dbMysql");
const StatusCliente = require("./StatusCliente")
 

const Cliente = sequelize.define("cliente",{

    id :{
    type: Sequelize.BIGINT,
      primaryKey:true,
      autoIncrement:true
    },
    nome :{
        type:Sequelize.STRING,
        allowNull:false,
         unique:true
     },
     endereco :{
        type:Sequelize.STRING,
        allowNull:false,
        
     },
    telefone :{
        type:Sequelize.STRING,
        allowNull:false,
        unique:true
     },
   limite_fiado :{
        type:Sequelize.DECIMAL(10, 2),
        allowNull:false,
         unique:true
     },
},{
    tableName: "cliente",
    timestamps: true
})



module.exports = Cliente