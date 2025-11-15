const express = require("express")
const {criar_tipo_apagamento,atualiza_tipo_pagamento,listar_tipos_pagamento} =require("../service/TipoPagamento")
const router = express.Router()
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


router.post("/",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{

    const body = {
        nome: req.body.nome,
        descricao : req.body.descricao
    }
    const results = await criar_tipo_apagamento(body);
    if (results.sucesso) {
        res.status(results.status_code).json(results.data);
    } else {
        res.status(results.status_code).json({ error: results.message });
    }

    
})


router.get("/list",checkToken, checkIdToken, async(req,res) =>{
    const results = await listar_tipos_pagamento();
    if (results.sucesso) {
        res.status(results.status_code).json(results.data);
    } else {
        res.status(results.status_code).json({ error: results.message });
    }
    
})


router.get("/",(req,res) =>{

})

router.delete("/",(req,res) =>{

})


router.put("/:id_tipo_pagamento",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{

    const id_tipo_pagamento = req.params.id_tipo_pagamento
    const body = {
        nome: req.body.nome,
        descricao : req.body.descricao
    }
    
    const results = await atualiza_tipo_pagamento(id_tipo_pagamento,body);
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }
    
})




module.exports = router