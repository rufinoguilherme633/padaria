const express = require("express")
const {criar_cargo,atualiza_cargo,lista_cargos} = require("../service/Cargo")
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
    const results = await criar_cargo(body);
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }

    
})
router.get("/list",checkToken, checkIdToken, checkAdministrator, async (req,res) =>{
  const results = await lista_cargos();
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


router.put("/:id_cargo",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{

    const id_cargo= req.params.id_cargo
    const body = {
        nome: req.body.nome,
        descricao : req.body.descricao
    }
    
    const results = await atualiza_cargo(id_cargo,body);
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }
    
})




module.exports = router