// const Funcionario = require("../models/Funcionario")
const FuncionarioModel = require("../models/Funcionario")
const {gerarToken} = require("./Token")
const bcrypt = require("bcrypt")
const {hash} = require("./HashSenha")

const Cargo = require("../models/Cargo")
const { where } = require("sequelize")
const  login = async (login) =>{

  
    if(!login.email ||typeof login.email === undefined || login.email === null){
        console.log("email não pode ser vazio")
        return {sucesso: false, status_code: 400,message: "email não pode ser vazio" };
    }
     if(!login.senha ||typeof login.senha === undefined || login.senha === null){
        console.log("senha não pode ser vazio")
         return { sucesso: false, status_code: 400,message: "senha não pode ser vazio" };
    }

  const user = await FuncionarioModel.findOne({where:{ email: login.email} });

  if (!user) {
    console.log("Usuario não encontrado");
    return { sucesso: false, status_code: 404,message: "Usuario não encontrado ou senha invalidas" };
  }

  const checkPassword = await bcrypt.compare(login.senha, user.senha);

  if (!checkPassword) {
    return { sucesso: false,status_code: 400, message: "Usuario não encontrado ou senha invalidas" };
  }

  try {
    const payload = {
      id: user.id,
      email: user.email,
    };

    console.log(payload)
    const token = gerarToken(payload)

    console.log("daqui" + token)

    const cargo = await Cargo.findOne({
      where: { id: user.id_cargo },
      attributes: ["nome"]
    });

    if (!cargo) {
  return { 
    sucesso: false, 
    status_code: 404, 
    message: "Cargo não encontrado para este usuário" 
  };
}
    const data = {
      token:token,
      cargo:cargo.nome,
      nome:user.nome
    }
    console.log(data)
    return { sucesso: true,status_code: 200, data: data };
  } catch (error) {
    console.log(error);
    return { sucesso: false, status_code: 500,message: error.message };
  }
}






const criar_funcionario = async (novo_funcionario) =>{
  for(const chave  in novo_funcionario){
    if(!novo_funcionario[chave] ||typeof novo_funcionario[chave] === undefined || novo_funcionario[chave] ===null ){
      console.log(chave + " não pode ser vazio")
      return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };

    }
    
  }
  
  const userEmail = await FuncionarioModel.findOne({where:{ email: novo_funcionario.email }});
  console.log("aqui " +userEmail)
  
  if (userEmail) {
    console.log("Email já cadastrado no nosso sistema");
    return { sucesso: false, status_code: 401,message: "Email já cadastrado no nosso sistema" };
  }

    const userNome = await FuncionarioModel.findOne({where:{ nome: novo_funcionario.nome }});
 
  if (userNome) {
    console.log("nome já cadastrado no nosso sistema");
    return { sucesso: false, status_code: 401,message: "nome já cadastrado no nosso sistema" };
  }

  const senhaHash =await hash(novo_funcionario.senha);
  novo_funcionario.senha = senhaHash

  
  try {
      const new_emploee = await  FuncionarioModel.create(novo_funcionario);

      return { sucesso: true, status_code:200,data: "criado com sucesso" };
  } catch (error) {
    console.log(error);
    return { sucesso: false,status_code:500, message: error.message };
  }

}



const listar_usuarios =async () =>{
try {
  const lista_funcionario = await FuncionarioModel.findAll({attributes: ['id', 'nome', 'email', 'id_cargo',"senha"]})
  
  const funcionarios = await Promise.all(
    lista_funcionario.map(async (f)=>{

      const cargo =  await Cargo.findOne({where:{id:f.id_cargo}, attributes: ['id','nome']}) ;
      return {
        "id":f.id,
        "nome" : f.nome,
        "email" :f.email,
        "cargo":cargo? cargo.nome:null,
        "id_cargo":cargo? cargo.id:null,
        "senha":f.senha
      }
     
  }))
  
  return { sucesso: true,status_code:200, data:funcionarios };

} catch (error) {
  return { sucesso: false,status_code:500, message: error.message };
}

}


const deletar_usuario = async (id_solicitante,id_funcionario) =>{



   if(!id_funcionario || id_funcionario === "undefined" ||   id_funcionario ==="" ||isNaN(id_funcionario) ){
      return { sucesso: false, status_code: 404,message:  "id não pode ser vazio ou invaludo"  };
    }



    if(Number(id_funcionario) ===Number(id_solicitante)){
         
         return { sucesso: false, status_code: 403 ,message: "usuario não pode excluir sua propria conta, peça a outro administrador"};
    }
  const user = await FuncionarioModel.findOne({where:{ id: id_funcionario }});
  if(!user){
    return { sucesso: false, status_code: 404,message: " nenhum usuario encontrado no sistema" };
  }


  try {

    await FuncionarioModel.destroy({where:{ id: id_funcionario}})
    return { sucesso: true, status_code: 200,data: "deletado com sucesso" };
  } catch (error) {
    return { sucesso: false,status_code:500, message: error.message };
    
  }

}


const administrador_atualizar_funcionario =async (id_funcionario, funcionario) =>{


  console.log("aqui atualizar")
    const userEmail = await FuncionarioModel.findOne({where:{ email: funcionario.email }});
    console.log("aqui " +userEmail)
  
  if (userEmail && userEmail.id != id_funcionario) {
    console.log("Email já cadastrado no nosso sistema");
    return { sucesso: false, status_code: 401,message: "Email já cadastrado no nosso sistema" };
  }

    const userNome = await FuncionarioModel.findOne({where:{ nome: funcionario.nome }});
 
  if (userNome && userNome.id != id_funcionario) {
    console.log("nome já cadastrado no nosso sistema");
    return { sucesso: false, status_code: 401,message: "nome já cadastrado no nosso sistema" };
  }

   const cargo =  await Cargo.findOne({where:{id:funcionario.id_cargo}});

   if(!cargo){
        return { sucesso: false, status_code: 404,message: "Nenhum cargo encontrado"}
   }

  for(const chave in funcionario){
    const valor = funcionario[chave]
    if(!valor || typeof valor === undefined || valor ===""){
          return { sucesso: false, status_code: 404,message: valor + "não pode ser vazio" };

    }
  }



  const senhaHash =await hash(funcionario.senha);
  funcionario.senha = senhaHash

  try {

    await FuncionarioModel.update({
      nome :funcionario.nome,
      email : funcionario.email,
      senha :  funcionario.senha,
      id_cargo :  funcionario.id_cargo
      },
      {where:{id:id_funcionario}
    });

    return { sucesso: true,status_code:200, data: "atualizado com sucesso" };
  } catch (error) {
    return { sucesso: false,status_code:500, message: error.message };
  }
  
}






module.exports = {
    login,
    criar_funcionario,
    listar_usuarios,
    deletar_usuario,
    administrador_atualizar_funcionario
}