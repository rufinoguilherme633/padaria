const {Sequelize, sequelize} = require("../database/dbMysql");
const Venda = require("./Venda")

const TipoPagamento = sequelize.define("tipo_pagamento",{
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
    tableName: "tipo_pagamento",
    timestamps: true
})





module.exports = TipoPagamento