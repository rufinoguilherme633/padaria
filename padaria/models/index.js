const Cargo = require("./Cargo")
const UnidadeMedida = require("./UnidadeMedida")
const StatusCliente = require("./StatusCliente")
const TipoPagamento = require("./TipoPagamento")
const Cliente = require("./Cliente")
const Funcionario = require("./Funcionario")
const TipoProduto = require("./TipoProduto")
const Produto = require("./Produto")
const Venda = require("./Venda")

const ProdutoVenda = require("./ProdutoVenda")
const {Sequelize ,sequelize} = require("../database/dbMysql")


Cargo.hasMany(Funcionario,{foreignKey:"id_cargo"})
Funcionario.belongsTo(Cargo,{foreignKey:"id_cargo"})



StatusCliente.hasMany(Cliente,{foreignKey:"id_status_cliente"})
Cliente.belongsTo(StatusCliente,{foreignKey:"id_status_cliente"})



Venda.belongsTo(Cliente,{foreignKey:"id_cliente"})
Venda.belongsTo(Funcionario,{foreignKey:"id_funcionario"})
Venda.belongsTo(TipoPagamento,{foreignKey:"id_tipo_pagamento"})



Produto.belongsTo(TipoProduto,{foreignKey:"id_tipo_produto"})

// Produto.belongsToMany(Venda,{through:"produto_venda",foreignKey:"id_produto", otherKey:"id_venda" })
// Produto.belongsToMany(Venda, {
//   through: ProdutoVenda,
//   foreignKey: "id_produto",
//   otherKey: "id_venda"
// });

Produto.hasMany(ProdutoVenda, { foreignKey: "id_produto" });
ProdutoVenda.belongsTo(Produto, { foreignKey: "id_produto" });



UnidadeMedida.hasMany(Produto,{foreignKey:"id_unidade_medida"})

// Venda.belongsToMany(Produto,{through:"produto_venda",foreignKey:"id_venda", otherKey:"id_produto" })

// Venda.belongsToMany(Produto, {
//   through: ProdutoVenda,
//   foreignKey: "id_venda",
//   otherKey: "id_produto"
// });

Venda.hasMany(ProdutoVenda, { foreignKey: "id_venda" });
ProdutoVenda.belongsTo(Venda, { foreignKey: "id_venda" });




Produto.belongsTo(UnidadeMedida,{foreignKey:"id_unidade_medida"})
TipoPagamento.hasMany(Venda,{foreignKey:"id_tipo_pagamento"})
TipoProduto.hasMany(Produto,{foreignKey:"id_tipo_produto"})



const syncModels = async() =>{
    try {
        await sequelize.sync({force:true})
        console.log("tabelas criada com sucesso")
    } catch (error) {
     console.log("erro ao criar tabelas" + error)   
    }
}



module.exports   = {
 Cargo ,
 Cliente, 
 Funcionario, 
 Produto,
 StatusCliente, 
 TipoPagamento ,
 TipoProduto ,
 UnidadeMedida, 
 Venda ,
 sequelize,
 ProdutoVenda,
 syncModels
};