const ProdutoVenda = require("../models/ProdutoVenda");
const ProdutoModel = require("../models/Produto");
const FuncionarioModel = require("../models/Funcionario");
const Cliente = require("../models/Cliente");
const { Venda, sequelize } = require("../models");
const TipoPagamento = require("../models/TipoPagamento");

const criar_produto_venda = async (produto_venda) => {
  for (const chave in produto_venda) {
    if (
      !produto_venda[chave] ||
      typeof produto_venda[chave] === undefined ||
      produto_venda[chave] === null
    ) {
      return {
        sucesso: false,
        status_code: 404,
        message: chave + " não pode ser vazio",
      };
    }
  }

  const existCliente = await Cliente.findOne({
    where: { id: produto_venda.id_cliente },
  });

  if (!existCliente) {
    console.log("cliente não existe no nosso sistema");
    return {
      sucesso: false,
      status_code: 404,
      message: "cliente não existe no nosso sistema",
    };
  }

  const user = await FuncionarioModel.findOne({
    where: { id: produto_venda.id_funcionario },
  });

  if (!user) {
    console.log("Usuario não encontrado");
    return {
      sucesso: false,
      status_code: 404,
      message: "Usuario não encontrado",
    };
  }

  const existTipoPagamento = await TipoPagamento.findOne({
    where: { id: produto_venda.id_tipo_pagamento },
  });

  if (!existTipoPagamento) {
    return {
      sucesso: false,
      status_code: 404,
      message: "tipo pagamento não existe no nosso humano",
    };
  }

  let validarSomaTotal = 0;

const produtos = {};

for (const p of produto_venda.produtos) {
  if (!produtos[p.id]) {
    produtos[p.id] = { ...p };
  } else {
    produtos[p.id].quantidade += p.quantidade;
  }
}

const produtosAgrupados = Object.values(produtos);

  
  for (const produto of produtosAgrupados) {
    const existeProduto = await ProdutoModel.findOne({
      where: { id: produto.id },
    });

    if (!existeProduto) {
      console.log("produto não encontrado no nosso sistema");
      return {
        sucesso: false,
        status_code: 404,
        message: "produto não encontrado no nosso sistema",
      };
    }

    if (existeProduto.quantidade < produto.quantidade) {
      return {
        sucesso: false,
        status_code: 403,
        message: "quantidade pedida não suficiente em relação ao nosso estoque",
      };
    }

    console.log("preco " + existeProduto.preco);
    validarSomaTotal += existeProduto.preco * produto.quantidade;
  }

  console.log(validarSomaTotal);
  if (validarSomaTotal !== produto_venda.valor_final) {
    return {
      sucesso: false,
      status_code: 403,
      message: `Valor final (${produto_venda.valor_final}) não confere com soma de produtos (${validarSomaTotal})`,
    };
  }

  if (
    produto_venda.pagamento_feito == false &&
    existCliente.limite_fiado < produto_venda.valor_final
  ) {
    return {
      sucesso: false,
      status_code: 403,
      message:
        "passou o limite fiado do cliente " +
        "limite_fiado " +
        existCliente.limite_fiado,
    };
  }
  const transaction = await sequelize.transaction();
  try {
    const venda = await Venda.create(
      {
        id_cliente: produto_venda.id_cliente,
        id_funcionario: produto_venda.id_funcionario,
        id_tipo_pagamento: produto_venda.id_tipo_pagamento,
        data_venda: produto_venda.data_venda,
        pagamento_feito: produto_venda.pagamento_feito,
        valor_final: produto_venda.valor_final,
      },
      { transaction }
    );

    for (const produto of produto_venda.produtos) {
      const new_produto_venda = await ProdutoVenda.create(
        {
          quantidade: produto.quantidade,
          id_produto: produto.id,
          id_venda: venda.id,
        },
        { transaction }
      );

      const produto_update = await ProdutoModel.findOne({
        where: { id: produto.id },
      });

      produto_update.quantidade -= produto.quantidade;
      if (produto_update.quantidade < 0) {
        return {
          sucesso: false,
          status_code: 403,
          message:
            "quantidade pedida não suficiente em relação ao nosso estoque",
        };
      }

      await produto_update.save({ transaction });
    }
    

    await transaction.commit();

    return { sucesso: true, status_code: 200, data: "criado com sucesso" };
  } catch (error) {
    await transaction.rollback();
    console.log(error);
    return { sucesso: false, status_code: 500, message: error.message };
  }
};

module.exports = {
  criar_produto_venda,
};
