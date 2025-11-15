const {Sequelize, sequelize} = require("../database/dbMysql");
const Produto = require("./Produto")

const TipoProduto = sequelize.define("tipo_produto",{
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
    tableName: "tipo_produto",
    timestamps: true
})





module.exports = TipoProduto