const {Sequelize, sequelize} = require("../database/dbMysql");
const Cargo = require("./Cargo")
 

const Funcionario = sequelize.define("funcionario",{

    id :{
    type: Sequelize.BIGINT,
      primaryKey:true,
      autoIncrement:true
    },
    nome :{
        type:Sequelize.STRING,
        allowNull:false,
        
     },
    email :{
        type:Sequelize.STRING,
        allowNull:false,
        unique:true
     },
    senha:{
        type:Sequelize.STRING,
        allowNull:false,
        
     }
},{
    tableName: "funcionario",
    timestamps: true
})



module.exports = Funcionario