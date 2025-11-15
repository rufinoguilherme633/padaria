const base_url = "http://localhost:8081/funcionario";

export async function logar(email, senha) {
  try {
    const response = await fetch(`${base_url}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    const data = await response.json();
    if (!response.ok) {
      console.log(data.error)



      return {
        sucesso: false,
        mensagem: data.error || "Usuário não encontrado",
      };
    }

    localStorage.setItem("userData", JSON.stringify(data.data));
console.log("eu aqui " +data)
    return { sucesso: true, data: data.data };
  } catch (error) {
    console.error("Erro ao logar:", error.message);
    return { sucesso: false, mensagem: "Erro de conexão com o servidor" };
  }
}

export async function listar_usuarios() {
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

export async function deletar_usuario(usuario) {
  console.log("opaa" + usuario);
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
    const response = await fetch(`${base_url}/${usuario}`, {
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

export async function editar_usuario(id_funcionario, funcionario_update) {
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
    const response = await fetch(`${base_url}/${id_funcionario}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        
      },
      body:JSON.stringify({ 
          nome: funcionario_update.nome,
          email: funcionario_update.email,
          senha: funcionario_update.senha,
          id_cargo: funcionario_update.id_cargo,
        })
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



export async function criar_funcionario(novo_funcionario) {
  console.log(novo_funcionario)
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
    const response = await fetch(`${base_url}/create_user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        
      },
      body:JSON.stringify({ 
          nome: novo_funcionario.nome,
          email: novo_funcionario.email,
          senha: novo_funcionario.senha,
          id_cargo: novo_funcionario.id_cargo,
        })
    });

    const data = await response.json();

    if (!response.ok) {

      console.log(data)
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
