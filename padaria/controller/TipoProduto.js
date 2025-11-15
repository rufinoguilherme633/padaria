const express = require("express")
const {criar_tipo_produto,atualiza_tipo_produto,listar_tipos_produtos,deletar_tipo_produto} = require("../service/TipoProduto")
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
    const results = await criar_tipo_produto(body);
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }

    
})



router.delete("/:id_tipo_produto",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{

    const id_tipo_produto = req.params.id_tipo_produto
    
    const results = await deletar_tipo_produto(id_tipo_produto);
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }
    
})


router.put("/:id_tipo_produto",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{

    const id_tipo_produto = req.params.id_tipo_produto
    const body = {
        nome: req.body.nome,
        descricao : req.body.descricao
    }
    
    const results = await atualiza_tipo_produto(id_tipo_produto,body);
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }
    
})


router.get("/list",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{
    const results = await listar_tipos_produtos();
    if (results.sucesso) {
        res.status(results.status_code).json(results.data);
    } else {
        res.status(results.status_code).json({ error: results.message });
    }
    
})


module.exports = router