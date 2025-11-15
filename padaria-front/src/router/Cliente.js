const base_url = "http://localhost:8081/cliente";

export async function listar_cliente() {
  const userDataString = localStorage.getItem("userData");

  if (!userDataString) {
    console.error("Token não encontrado");
    return null;
  }

  const userData = JSON.parse(userDataString);
  const token = userData.token;

  if (!token) {
    console.error("Token não encontrado no objeto userData");
    return null;
  }

  try {
    const response = await fetch(`${base_url}/list`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return { sucesso: false, mensagem: data.error };
    }

    return { sucesso: true, data: data };
  } catch (error) {
    return { sucesso: false, mensagem: "Erro de conexão com o servidor" };
  }
}

export async function deletar_cliente(cliente) {
  console.log("opaa" + cliente);
  const userDataString = localStorage.getItem("userData");

  if (!userDataString) {
    console.error("Token não encontrado");
    return null;
  }

  const userData = JSON.parse(userDataString);
  const token = userData.token;

  if (!token) {
    console.error("Token não encontrado no objeto userData");
    return null;
  }

  try {
    const response = await fetch(`${base_url}/${cliente}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        sucesso: false,
        mensagem: data.error || "Erro ao excluir o funcionário.",
      };
    }

    return { sucesso: true, data: data.data };
  } catch (error) {
    return { sucesso: false, mensagem: "Erro de conexão com o servidor" };
  }
}

export async function editar_cliente(id_cliente, novo_cliente) {
  const userDataString = localStorage.getItem("userData");

  if (!userDataString) {
    console.error("Token não encontrado");
    return null;
  }

  const userData = JSON.parse(userDataString);
  const token = userData.token;

  if (!token) {
    console.error("Token não encontrado no objeto userData");
    return null;
  }

  try {
    const response = await fetch(`${base_url}/${id_cliente}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        nome: novo_cliente.nome,
        endereco: novo_cliente.endereco,
        telefone: novo_cliente.telefone,
        limite_fiado: novo_cliente.limite_fiado,
        status_cliente: novo_cliente.status_cliente,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        sucesso: false,
        mensagem: data.error || "Erro ao excluir o funcionário.",
      };
    }

    return { sucesso: true, data: data.data };
  } catch (error) {
    return { sucesso: false, mensagem: "Erro de conexão com o servidor" };
  }
}

export async function criar_cliente(novo_cliente) {


  console.log("router"+novo_cliente);


  const userDataString = localStorage.getItem("userData");

  if (!userDataString) {
    console.error("Token não encontrado");
    return null;
  }

  const userData = JSON.parse(userDataString);
  const token = userData.token;

  if (!token) {
    console.error("Token não encontrado no objeto userData");
    return null;
  }

  try {
    const response = await fetch(`${base_url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        nome: novo_cliente.nome,
        endereco: novo_cliente.endereco,
        telefone: novo_cliente.telefone,
        limite_fiado: novo_cliente.limite_fiado,
        id_status_cliente: novo_cliente.id_status_cliente,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log(data);
      return {
        sucesso: false,
        mensagem: data.error || "Erro ao excluir o funcionário.",
      };
    }

    return { sucesso: true, data: data.data };
  } catch (error) {
    return { sucesso: false, mensagem: "Erro de conexão com o servidor" };
  }
}
