const TipoPagamento = require("../models/TipoPagamento")


const criar_tipo_apagamento = async (tipo_pagamento)=>{
    for(const chave in tipo_pagamento){
        if(!tipo_pagamento[chave] || typeof tipo_pagamento[chave] === undefined || tipo_pagamento[chave] === ""){
            return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };
        }
    }
    const nomeExiste = await TipoPagamento.findOne({where:{nome: tipo_pagamento.nome}})

    if(nomeExiste){
         return { sucesso: false, status_code: 404,message:  + "nome ja cadastrado no nosso sistema" };
    }

    try {
        const new_tipo_pagamento = await  TipoPagamento.create(tipo_pagamento);
        return { sucesso: true, status_code:200,data: "criado com sucesso" };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}





const atualiza_tipo_pagamento = async (id_tipo_pagamento,tipo_pagamento) =>{
    const tipo_pagamento_exist = await TipoPagamento.findOne({wheree:{id:id_tipo_pagamento}});

    if(!tipo_pagamento_exist){
        return { sucesso: false, status_code: 404,message: "nenhum tipo de pagamento encontrado para atualizar" };
    }

    for(const chave in tipo_pagamento){
        if(!tipo_pagamento[chave] || typeof tipo_pagamento[chave] === undefined || tipo_pagamento[chave] === ""){
            return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };
        }
    }


    const nomeExiste = await TipoPagamento.findOne({where:{nome: tipo_pagamento.nome}})
    if(nomeExiste && nomeExiste.id != id_tipo_pagamento){
         return { sucesso: false, status_code: 404,message:  + "nome ja cadastrado no nosso sistema" };
    }
    
    try {
        const update_tipo_pagamento= await  TipoPagamento.update({
            nome:tipo_pagamento.nome,
            descricao:tipo_pagamento.descricao
        },
            {where:{id:id_tipo_pagamento}
        }
    );
        return { sucesso: true, status_code:200,data: "atualizado com sucesso" };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}


const listar_tipos_pagamento = async() =>{
    try {
        const tipos_pagamento  =  await TipoPagamento.findAll({attributes:["id","nome","descricao"]});

        return { sucesso: true, status_code:200,data: tipos_pagamento};
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}


module.exports = {
    criar_tipo_apagamento,
    atualiza_tipo_pagamento,
    listar_tipos_pagamento
}