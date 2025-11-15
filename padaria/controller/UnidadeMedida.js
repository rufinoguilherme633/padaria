const express = require("express")
const {criar_unidade_medida,atualiza_unidade_medida,deletar_unidade_medida,lista_unidade_medida} = require("../service/UnidadeMedida")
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
    const results = await criar_unidade_medida(body);
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }

    
})

router.get("/",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{


    const results = await lista_unidade_medida();
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }

    
})


    


router.get("/",(req,res) =>{

})

router.delete("/",(req,res) =>{

})


router.put("/:id_unidade_medida",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{

    const id_unidade_medida= req.params.id_unidade_medida
    const body = {
        nome: req.body.nome,
        descricao : req.body.descricao
    }
    
    const results = await atualiza_unidade_medida(id_unidade_medida,body);
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }
    
})





router.delete("/:id_unidade_medida",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{

    const id_unidade_medida= req.params.id_unidade_medida
    
    const results = await deletar_unidade_medida(id_unidade_medida);
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }
    
})



module.exports = router