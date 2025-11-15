const {Sequelize, sequelize} = require("../database/dbMysql");
const Produto = require("./Produto")

const UnidadeMedida = sequelize.define("unidade_medida",{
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
    tableName: "unidade_medida",
    timestamps: true
})





module.exports = UnidadeMedida