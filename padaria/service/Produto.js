const { DOUBLE } = require("sequelize");
const ProdutoModel = require("../models/Produto");
const TipoProduto = require("../models/TipoProduto");
const UnidadeMedida = require("../models/UnidadeMedida");
const { parse } = require("dotenv");

const criar_produto = async (produto) => {
  for (const chave in produto) {
    if (
      !produto[chave] ||
      typeof produto[chave] === undefined ||
      produto[chave] === null
    ) {
      return {
        sucesso: false,
        status_code: 404,
        message: chave + " não pode ser vazio",
      };
    }
  }
  const existeProduto = await ProdutoModel.findOne({
    where: { nome: produto.nome },
  });

  if (existeProduto) {
    console.log("produto já cadastrado no nosso sistema");
    return {
      sucesso: false,
      status_code: 404,
      message: "produto já cadastrado no nosso sistema",
    };
  }

  const existetipoProduto = await TipoProduto.findOne({
    where: { id: produto.id_tipo_produto },
  });

  if (!existetipoProduto) {
    console.log("tipo produto não cadastrado no nosso sistema");
    return {
      sucesso: false,
      status_code: 404,
      message: "tipo produto não cadastrado no nosso sistema",
    };
  }
  const existeunidadeMedida = await UnidadeMedida.findOne({
    where: { id: produto.id_unidade_medida },
  });

  if (!existeunidadeMedida) {
    console.log("unidade medida não cadastrado no nosso sistema");
    return {
      sucesso: false,
      status_code: 404,
      message: "unidade medida não cadastrado no nosso sistema",
    };
  }

  if (produto.preco < 0) {
    return {
      sucesso: false,
      status_code: 404,
      message: "preço não pode ser menor que 0",
    };
  }

  try {
    const new_produto = await ProdutoModel.create(produto);

    return { sucesso: true, status_code: 200, data: "criado com sucesso" };
  } catch (error) {
    console.log(error);
    return { sucesso: false, status_code: 500, message: error.message };
  }
};

const atualizar_produto = async (id_produto, produto) => {
  for (const chave in produto) {
    if (
      !produto[chave] ||
      typeof produto[chave] === undefined ||
      produto[chave] === null
    ) {
      return {
        sucesso: false,
        status_code: 404,
        message: chave + " não pode ser vazio",
      };
    }
  }
  const existeProduto = await ProdutoModel.findOne({
    where: { id: id_produto },
  });

  if (!existeProduto) {
    console.log("produto não existe no nosso sistema");
    return {
      sucesso: false,
      status_code: 404,
      message: "produto não existe no nosso sistema",
    };
  }

  const existNomeProduto = await ProdutoModel.findOne({
    where: { nome: produto.nome },
  });

  if (existNomeProduto && existNomeProduto.id != id_produto){
    console.log("produto já existente no sistema");
    return {
      sucesso: false,
      status_code: 404,
      message: "produto já existente no sistema",
    };
  }

  const existetipoProduto = await TipoProduto.findOne({
    where: { id: produto.id_tipo_produto },
  });

  if (!existetipoProduto) {
    console.log("tipo produto não cadastrado no nosso sistema");
    return {
      sucesso: false,
      status_code: 404,
      message: "tipo produto não cadastrado no nosso sistema",
    };
  }
  const existeunidadeMedida = await UnidadeMedida.findOne({
    where: { id: produto.id_unidade_medida },
  });

  if (!existeunidadeMedida) {
    console.log("unidade medida não cadastrado no nosso sistema");
    return {
      sucesso: false,
      status_code: 404,
      message: "unidade medida não cadastrado no nosso sistema",
    };
  }

  if (produto.preco < 0) {
    return {
      sucesso: false,
      status_code: 404,
      message: "preço não pode ser menor que 0",
    };
  }

  try {
    await ProdutoModel.update(
      {
        nome: produto.nome,
        id_tipo_produto: produto.id_tipo_produto,
        id_unidade_medida: produto.id_unidade_medida,
        preco: produto.preco,
        quantidade:produto.quantidade
      },
      { where: { id: id_produto } }
    );

    return { sucesso: true, status_code: 200, data: "atualizado com sucesso" };
  } catch (error) {
    return { sucesso: false, status_code: 500, message: error.message };
  }
};


const listar_produto =async () =>{
try {
  const listar_produtos = await ProdutoModel.findAll()
  
  const produtos = await Promise.all(
    listar_produtos.map(async (f)=>{

      const unidade_medida =  await UnidadeMedida.findOne({where:{id:f.id_unidade_medida}, attributes: ['nome']}) ;
       const id_tipo_produto =  await TipoProduto.findOne({where:{id:f.id_tipo_produto}, attributes: ['nome']}) ;
      
      return {
        "nome" : f.nome,
        "quantidade" :parse.double(f.quantidade),
        "unidade_medida":unidade_medida? unidade_medida.nome:null,
         "tipo_produto":id_tipo_produto? id_tipo_produto.nome:null
      }
     
  }))
  
  return { sucesso: true,status_code:200, data:produtos };

} catch (error) {
  return { sucesso: false,status_code:500, message: error.message };
}

}


module.exports = {
  criar_produto,
  atualizar_produto,
  listar_produto
};
