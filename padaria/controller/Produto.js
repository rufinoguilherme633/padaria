const express = require("express")

const router = express.Router()

const {criar_produto,atualizar_produto,listar_produto} = require("../service/Produto")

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


router.post("/create_produto", checkToken, checkIdToken, checkAdministrator, async(req,res) =>{
    const novo_produto = {
        nome: req.body.nome,
        id_tipo_produto : req.body.id_tipo_produto,
        id_unidade_medida : req.body.id_unidade_medida,
        preco:req.body.preco ,
        quantidade:req.body.quantidade
    }

    const results = await criar_produto(novo_produto);

    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }

})


router.get("/list",checkToken, checkIdToken, async(req,res) =>{
    const results = await listar_produto();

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


router.put("/:id",checkToken, checkIdToken, checkAdministrator, async (req,res) =>{


    
    const id_produto = req.params.id

    console.log("quantidade   "+req.body.quantidade)
    const produto = {
         nome: req.body.nome,
        id_tipo_produto : req.body.id_tipo_produto,
        id_unidade_medida : req.body.id_unidade_medida,
        preco:req.body.preco ,
        quantidade:req.body.quantidade
    }
    const results = await atualizar_produto(id_produto,produto);

    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }

})




module.exports = router