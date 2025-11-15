const StatusCliente  = require("../models/StatusCliente")



const criar_status_cliente = async (statusCliente)=>{

  for(const chave  in statusCliente){
    if(!statusCliente[chave] ||typeof statusCliente[chave] === undefined || statusCliente[chave] ===null ){
      return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };
    }
    
  }
  const existNomeStatusClient = await StatusCliente.findOne({where:{ nome: statusCliente.nome }});

  
  if (existNomeStatusClient) {
    console.log("nome já cadastrado no nosso sistema");
    return { sucesso: false, status_code: 404,message: "nome já cadastrado no nosso sistema" };
  }

  try {
      const new_status_clietne = await  StatusCliente.create(statusCliente);

      return { sucesso: true, status_code:200,data: "criado com sucesso" };
  } catch (error) {
    console.log(error);
    return { sucesso: false,status_code:500, message: error.message };
  }

}


const atualiza_status_cliente= async (id_status_cliente,status_cliente) =>{
    const status_cliente_exist = await StatusCliente.findOne({wheree:{id:id_status_cliente}});

    if(!status_cliente_exist){
        return { sucesso: false, status_code: 404,message: "nenhum status cliente encontrado para atualizar" };
    }

    for(const chave in status_cliente){
        if(!status_cliente[chave] || typeof status_cliente[chave] === undefined || status_cliente[chave] === ""){
            return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };
        }
    }

    const nomeExiste = await StatusCliente.findOne({where:{nome: status_cliente.nome}})
    if(nomeExiste && nomeExiste.id != id_status_cliente){
         return { sucesso: false, status_code: 404,message:  + "nome ja cadastrado no nosso sistema" };
    }
    
    try {
        const update_status_cliente = await  StatusCliente.update({
            nome:status_cliente.nome,
             descricao:status_cliente.descricao
        },
            {where:{id:id_status_cliente}
        }
    );
        return { sucesso: true, status_code:200,data: "atualizado com sucesso" };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}




const lista_status_cliente = async() =>{

  try {
      const lista_status_cliente = await  StatusCliente.findAll({attributes:["id","nome","descricao"]});

      return { sucesso: true, status_code:200,data:  lista_status_cliente };
  } catch (error) {
    console.log(error);
    return { sucesso: false,status_code:500, message: error.message };
  }

}


const deletar_status_cliente = async(id_status_cliente) =>{
  const existe_id_status_cliente= await StatusCliente.findOne({where:{id:id_status_cliente}})
    if(!existe_id_status_cliente){
         return { sucesso: false, status_code: 404,message: "status não cadastrado no nosso sistema" };
    }
    
    try {
        const status_cliente  =  await StatusCliente.destroy({where:{id:id_status_cliente}});

        return { sucesso: true, status_code:200,data: "deletado com sucesso"};
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}

module.exports = {
    criar_status_cliente,
    lista_status_cliente,
    atualiza_status_cliente,
    deletar_status_cliente
    
}