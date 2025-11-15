const UnidadeMedida = require("../models/UnidadeMedida")


const criar_unidade_medida = async (unidade_medida) =>{
    for(const chave in unidade_medida){
        if(!unidade_medida[chave] || typeof unidade_medida[chave] === undefined || unidade_medida[chave] === ""){
            return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };
        }
    }
    const nomeExiste = await UnidadeMedida.findOne({where:{nome: unidade_medida.nome}})

    if(nomeExiste){
         return { sucesso: false, status_code: 404,message:  + "nome ja cadastrado no nosso sistema" };
    }

    try {
        const new_unidade_medida = await  UnidadeMedida.create(unidade_medida);
        return { sucesso: true, status_code:200,data: "criado com sucesso" };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}



const atualiza_unidade_medida =async  (id_unidade_medida,unidade_medida) =>{
    const unidade_medida_exist = await UnidadeMedida.findOne({wheree:{id:id_unidade_medida}});

    if(!unidade_medida_exist){
        return { sucesso: false, status_code: 404,message: "nenhuma unidade medida encontrada para atualizar" };
    }

    for(const chave in unidade_medida){
        if(!unidade_medida[chave] || typeof unidade_medida[chave] === undefined || unidade_medida[chave] === ""){
            return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };
        }
    }

    const nomeExiste = await UnidadeMedida.findOne({where:{nome: unidade_medida.nome}})
    if(nomeExiste && nomeExiste.id != id_unidade_medida){
         return { sucesso: false, status_code: 404,message:  + "nome ja cadastrado no nosso sistema" };
    }
    
    try {
        const update_unidade_medida = await  UnidadeMedida.update({
             nome:unidade_medida.nome,
             descricao:unidade_medida.descricao
        },
            {where:{id:id_unidade_medida}
        }
    );
        return { sucesso: true, status_code:200,data: "atualizado com sucesso" };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }


}

const deletar_unidade_medida = async  (id_unidade_medida) =>{
    const unidade_medida_exist = await UnidadeMedida.findOne({wheree:{id:id_unidade_medida}});

    if(!unidade_medida_exist){
        return { sucesso: false, status_code: 404,message: "nenhuma unidade medida encontrada para atualizar" };
    }
    
    try {
        const delete_unidade_medida = await  UnidadeMedida.destroy(
            {where:{id:id_unidade_medida}
        }
    );
        return { sucesso: true, status_code:200,data: "deletado com sucesso" };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }


}



const lista_unidade_medida =async () =>{

    try {
        const unidades_medidas = await UnidadeMedida.findAll({attributes:["id","nome","descricao"]})

        console.log(unidades_medidas)

        if(unidades_medidas.length === 0){
             return { sucesso: false,status_code:200, message: "Nenhum unidade encontrada" };
        }

       return { sucesso: true, status_code:200,data: unidades_medidas };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}
module.exports = {
    criar_unidade_medida,
    atualiza_unidade_medida,
    deletar_unidade_medida,
    lista_unidade_medida
}