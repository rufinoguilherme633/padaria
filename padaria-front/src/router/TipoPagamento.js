const base_url = "http://localhost:8081/tipo_pagamento";

export async function listar_tipo_pagamento() {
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
