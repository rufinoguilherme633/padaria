import Input from "../components/Input/Input";
import Button from "../components/Button/Button";

import { useState } from "react";
import { logar as logarFuncionario } from "../router/Funcionario";
import { Link, useNavigate } from "react-router-dom";
function Login() {
  const navigate = useNavigate();
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");

  const [erro, setErro] = useState("");

  async function logar(e) {
    e.preventDefault();
    console.log("aqui");
    console.log(username);
    console.log(password);

    const resultado = await logarFuncionario(username, password);

    if (!resultado.sucesso) {
      setErro(resultado.mensagem);
      return;
    }

    setErro("");

    if (resultado.data.cargo === "Administrador") {
      navigate("/dashboard/home");
    } else {
      navigate("/dashboard/venda");
    }
  }
  return (
    <>
      <form>
        <Input
          type="text"
          id_input="usuario"
          name="usuario"
          placeholder="Digite seu usuário"
          text="Usuário"
          onChange={(e) => setusername(e.target.value)}
          
        />

        {/* Input de Senha */}
        <Input
          type="password"
          id_input="senha"
          name="senha"
          placeholder="Digite sua senha"
          text="Senha"
          onChange={(e) => setpassword(e.target.value)}
          
        />
        {erro && <p style={{ color: "red", marginTop: "10px" }}>{erro}</p>}
        <Button text="entrar" onClick={(e) => logar(e)} />
      </form>
    </>
  );
}

export default Login;
