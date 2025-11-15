const express = require("express")

const router = express.Router()
const {criar_produto_venda} = require("../service/ProdutoVenda")
// const {} = require("../service/")

const jwt = require("jsonwebtoken")
const FuncionarioModel = require("../models/Funcionario")

function checkToken (req,res,next){
  
  const authHEaderv = req.headers["authorization"]
  
  const token = authHEaderv && authHEaderv.split(" ")[1]
    
    if(!token){
        return  res.status(403).json({message: "acesso negado" })
    }

    try {
        const decoded = jwt.verify(token,process.env.SECRET)
        req.userToken = decoded;
        next()
    } catch (error) {
         res.status(400).json({message:"token invalido"} +error)
    }
}



async function checkIdToken(req,res,next){
try {
    const userId = req.userToken.id;
    const existUser =await  FuncionarioModel.findOne({where:{id:userId}})

     if(!existUser){

        res.status(400).json({message:"usuario não existe ou token invalido"})
     }


     next()
} catch (error) {
    res.status(500).json({ message: "Erro interno"+error });
}

}


async function  checkAdministrator(req,res,next){

    try {
    const userId = req.userToken.id;
    const existUser = await FuncionarioModel.findOne({where:{id:userId}})

     if(existUser.id_cargo != 1){
        res.status(403).json({message:"usuario não tem permissão para fazer essa requisição"})
     }

     next()
    } catch (error) {
        res.status(500).json({ message: "Erro interno"+error });
    }

}


router.post("/", checkToken, checkIdToken, async(req,res) =>{
    const produto_venda = {
        id_cliente: req.body.id_cliente,
        id_funcionario:req.userToken.id,
        id_tipo_pagamento: req.body.id_tipo_pagamento ,
        data_venda: req.body.data_venda,
        pagamento_feito:req.body.pagamento_feito,
        valor_final:req.body.valor_final,
        produtos :req.body.produtos
    }

    console.log("antes" + req.userToken.id)



   const results = await criar_produto_venda(produto_venda);
    if (results.sucesso) {
        res.status(results.status_code).json(results.data);
    } else {
        res.status(results.status_code).json({ error: results.message });
    }

})


module.exports  = router