const {Sequelize, sequelize} = require("../database/dbMysql");
const Funcionario = require("./Funcionario")

const Cargo = sequelize.define("cargo",{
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
    tableName: "cargo",
    timestamps: true
})





module.exports = Cargo