const express = require("express");
const bodyParser = require("body-parser");

const cors = require("cors")
const FuncionarioController = require("./controller/Funcionario");
const TipoProdutoController = require("./controller/TipoProduto")
const UnidadeMedidaController = require("./controller/UnidadeMedida")
const CargoController = require("./controller/Cargo")
const StatusCliente = require("./controller/StatusCliente")
const ClienteController = require("./controller/Cliente")
const ProdutoController = require("./controller/Produto")

const TipoPagamento = require("./controller/TipoPagamento")
const ProdutoVenda = require("./controller/ProdutoVenda")
const {syncModels} = require("./models/index")

const app =  express()

// syncModels();

app.use(cors({
    origin:"*",
    methods:["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders:["Content-Type", "Authorization", "Origin", "Accept"]
}))


app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())



app.use("/funcionario", FuncionarioController)
app.use("/tipo_produto",TipoProdutoController)
app.use("/unidade_medida",UnidadeMedidaController)
app.use("/cargo",CargoController)
app.use("/status_cliente",StatusCliente)
app.use("/cliente",ClienteController)
app.use("/produto",ProdutoController)
app.use("/tipo_pagamento",TipoPagamento)
app.use("/venda", ProdutoVenda)

const port = 8081
app.listen(port, ()=>{
    console.log("servidor rodando na porta " + port)
})


