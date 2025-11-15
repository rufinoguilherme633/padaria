const {Sequelize, sequelize} = require("../database/dbMysql");
const TipoProduto = require("./TipoProduto")
const UnidadeMedida = require("./UnidadeMedida")
const Venda = require("./Venda")

const Produto = sequelize.define("produto",{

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
  quantidade:{
    type:Sequelize.DECIMAL(10, 2),
        allowNull:false,
  },
   preco :{
        type:Sequelize.DECIMAL(10, 2),
        allowNull:false,
         
     },
},{
    tableName: "produto",
    timestamps: true
})


module.exports = Produto