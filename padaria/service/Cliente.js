const Cliente = require("../models/Cliente");
const StatusCliente = require("../models/StatusCliente");

const criar_cliente = async (novo_cliente) => {
  for (const chave in novo_cliente) {
    if (
      !novo_cliente[chave] ||
      typeof novo_cliente[chave] === undefined ||
      novo_cliente[chave] === null
    ) {
      return {
        sucesso: false,
        status_code: 401,
        message: chave + " não pode ser vazio",
      };
    }
  }

  if (novo_cliente.limite_fiado < 0) {
    return {
      sucesso: false,
      status_code: 403,
      message: "limite fiado não pode ser menor que 0",
    };
  }

  const existStatusCliente = await StatusCliente.findOne({
    where: { id: novo_cliente.id_status_cliente },
  });

  if (!existStatusCliente) {
    console.log("status não encontrado");
    return {
      sucesso: false,
      status_code: 404,
      message: "status não encontrado",
    };
  }
  const existCliente = await Cliente.findOne({
    where: { nome: novo_cliente.nome },
  });

  if (existCliente) {
    console.log("nome já cadastrado no nosso sistema");
    return {
      sucesso: false,
      status_code: 404,
      message: "nome já cadastrado no nosso sistema",
    };
  }

  try {
    const new_cliente = await Cliente.create(novo_cliente);

    return { sucesso: true, status_code: 200, data: "criado com sucesso" };
  } catch (error) {
    console.log(error);
    return { sucesso: false, status_code: 500, message: error.message };
  }
};

const lista_cliente = async () => {
  try {
    const lista_cliente = await Cliente.findAll();

    const clientes = await Promise.all(
      lista_cliente.map(async (f) => {
        const status_cliente = await StatusCliente.findOne({
          where: { id: f.id_status_cliente },
          attributes: ["id","nome"],
        });
        return {
          id: f.id,
          nome: f.nome,
          endereco: f.endereco,
          telefone: f.telefone,
          limite_fiado: f.limite_fiado,
          status_cliente: status_cliente ? status_cliente.nome : null,
          id_status_cliente: status_cliente ? status_cliente.id : null,
        };
      })
    );


    console.log(clientes)
    return { sucesso: true, status_code: 200, data: clientes };
  } catch (error) {
    return { sucesso: false, status_code: 500, message: error.message };
  }
};

const atualizar_cliente = async (id_cliente, cliente) => {
  for (const chave in cliente) {
    if (
      !cliente[chave] ||
      typeof cliente[chave] === undefined ||
      cliente[chave] === null
    ) {
      return {
        sucesso: false,
        status_code: 401,
        message: chave + " não pode ser vazio",
      };
    }
  }

  if (isNaN(id_cliente)) {
    return {
      sucesso: false,
      status_code: 401,
      message: id_cliente + " precisa ser um numero",
    };
  }

  if (isNaN(cliente.id_status_cliente)) {
    return {
      sucesso: false,
      status_code: 401,
      message: cliente.id_status_cliente + " precisa ser um numero",
    };
  }

  const existCliente = await Cliente.findOne({ where: { id: id_cliente } });

  if (!existCliente) {
    return {
      sucesso: false,
      status_code: 404,
      message: "nenhum cliente cadastrado no nosso sistema",
    };
  }

  const existClienteNome = await Cliente.findOne({
    where: { nome: cliente.nome },
  });

  if (existClienteNome && existCliente.id != id_cliente) {
    console.log("nome cliente já cadastrado no nosso sistema");
    return {
      sucesso: false,
      status_code: 404,
      message: "nome cliente já cadastrado no nosso sistema",
    };
  }

  const existStatusCliente = await StatusCliente.findOne({
    where: { id: cliente.id_status },
  });
  if (!existStatusCliente) {
    console.log("status não encontrado");
    return {
      sucesso: false,
      status_code: 404,
      message: "status não encontrado",
    };
  }
  for (const chave in cliente) {
    const valor = cliente[chave];
    if (!valor || typeof valor === undefined || valor === "") {
      return {
        sucesso: false,
        status_code: 404,
        message: valor + "não pode ser vazio",
      };
    }
  }

  try {
    await Cliente.update(
      {
        nome: cliente.nome,
        endereco: cliente.endereco,
        telefone: cliente.telefone,
        limite_fiado: cliente.limite_fiado,
        cargo: cliente.id_status_cliente,
      },
      { where: { id: id_cliente } }
    );

    return { sucesso: true, status_code: 200, data: "atualizado com sucesso" };
  } catch (error) {
    return { sucesso: false, status_code: 500, message: error.message };
  }
};

module.exports = {
  criar_cliente,
  lista_cliente,
  atualizar_cliente,
};
