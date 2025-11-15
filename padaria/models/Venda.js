const {Sequelize, sequelize} = require("../database/dbMysql");
const Funcionario = require("./Funcionario");
const TipoPagamento = require("./TipoPagamento");
const Cliente = require("./Cliente");
const Produto = require("./Produto")

const Venda = sequelize.define("venda",{

    id :{
    type: Sequelize.BIGINT,
      primaryKey:true,
      autoIncrement:true
    },
    data_venda :{
        type:Sequelize.DATE,
        allowNull:false,

     },
     pagamento_feito :{
        type:Sequelize.BOOLEAN,
        allowNull:false,
        
     },
    valor_final :{
        type:Sequelize.DECIMAL(10,2),
        allowNull:false,
        
     },
   
},{
    tableName: "venda",
    timestamps: true
})


module.exports = Venda