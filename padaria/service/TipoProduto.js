const TipoProdutoModel = require("../models/TipoProduto")

const criar_tipo_produto = async (tipo_produto) =>{

    for(const chave in tipo_produto){
        if(!tipo_produto[chave] || typeof tipo_produto[chave] === undefined || tipo_produto[chave] === ""){
            return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };
        }
    }
    const nomeExiste = await TipoProdutoModel.findOne({where:{nome: tipo_produto.nome}})

    if(nomeExiste){
         return { sucesso: false, status_code: 404,message:  + "nome ja cadastrado no nosso sistema" };
    }

    try {
        const new_tipo_produto = await  TipoProdutoModel.create(tipo_produto);
        return { sucesso: true, status_code:200,data: "criado com sucesso" };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}



const atualiza_tipo_produto = async (id_tipo_produto,tipo_produto) =>{
    const tipo_produto_exist = await TipoProdutoModel.findOne({wheree:{id:id_tipo_produto}});

    if(!tipo_produto_exist){
        return { sucesso: false, status_code: 404,message: "nenhum produto encontrado para atualizar" };
    }

    for(const chave in tipo_produto){
        if(!tipo_produto[chave] || typeof tipo_produto[chave] === undefined || tipo_produto[chave] === ""){
            return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };
        }
    }

    console.log("aqui  "+tipo_produto)
    const nomeExiste = await TipoProdutoModel.findOne({where:{nome: tipo_produto.nome}})
    if(nomeExiste && nomeExiste.id != id_tipo_produto){
         return { sucesso: false, status_code: 404,message:  + "nome ja cadastrado no nosso sistema" };
    }
    
    try {
        const update_tipo_produto = await  TipoProdutoModel.update({
            nome:tipo_produto.nome,
             descricao:tipo_produto.descricao
        },
            {where:{id:id_tipo_produto}
        }
    );
        return { sucesso: true, status_code:200,data: "atualizado com sucesso" };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}

const listar_tipos_produtos = async() =>{
    try {
        const tipos_produtos  =  await TipoProdutoModel.findAll({attributes:["id","nome","descricao",]});

        return { sucesso: true, status_code:200,data: tipos_produtos};
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}



const deletar_tipo_produto = async(id_tipo_produto) =>{
    const existe_tipo_produto= await TipoProdutoModel.findOne({where:{id:id_tipo_produto}})
    if(!existe_tipo_produto){
         return { sucesso: false, status_code: 404,message: "produto não cadastrado no nosso sistema" };
    }
    
    try {
        const tipos_produtos  =  await TipoProdutoModel.destroy({where:{id:id_tipo_produto}});

        return { sucesso: true, status_code:200,data: "deletado com sucesso"};
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}


module.exports = {
    criar_tipo_produto,
    atualiza_tipo_produto,
    listar_tipos_produtos,
    deletar_tipo_produto
}