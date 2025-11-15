const {Sequelize, sequelize} = require("../database/dbMysql");
const Cliente = require("./Cliente")

const StatusCliente = sequelize.define("status_cliente",{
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
    descricao:{
        type:Sequelize.STRING,
    }
},{
    tableName: "status_cliente",
    timestamps: true
})





module.exports = StatusCliente