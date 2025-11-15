const express = require("express")
const {login,criar_funcionario, listar_usuarios,administrador_atualizar_funcionario,deletar_usuario} = require("../service/Funcionario")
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



router.post("/auth", async (req,res) =>{

    const body = {
        email: req.body.email,
        senha : req.body.senha
    }

    const results = await login(body);
    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }
    
})


router.post("/create_user", checkToken, checkIdToken, checkAdministrator, async(req,res) =>{
    const novo_funcionario = {
        nome: req.body.nome,
        email : req.body.email,
        senha : req.body.senha,
        id_cargo:req.body.id_cargo 
    }

    const results = await criar_funcionario(novo_funcionario);

    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }

})
router.get("/list",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{
    const results = await listar_usuarios();

    if (results.sucesso) {
        res.status(results.status_code).json(results.data);
    } else {
        res.status(results.status_code).json({ error: results.message });
    }
})


router.get("/",(req,res) =>{

})

router.delete("/:id_funcionario",checkToken, checkIdToken, checkAdministrator, async(req,res) =>{
    const id_funcionario = req.params.id_funcionario

    const id_solicitante = req.userToken.id
    

    const results = await deletar_usuario(id_solicitante,id_funcionario);

    if (results.sucesso) {
        return res.status(results.status_code).json({data:results.data});
    } else {
        return res.status(results.status_code).json({ error: results.message });
    }


})


router.put("/:id",checkToken, checkIdToken, checkAdministrator, async (req,res) =>{

    const id_funcionario = req.params.id
    const funcionario_update = {
        nome :req.body.nome,
        email:req.body.email,
        senha:req.body.senha,
        id_cargo:req.body.id_cargo
    }
    const results = await administrador_atualizar_funcionario(id_funcionario,funcionario_update);

    if (results.sucesso) {
        res.status(results.status_code).json({data:results.data});
    } else {
        res.status(results.status_code).json({ error: results.message });
    }

})



module.exports = router