import { useState, useEffect } from "react";
import {
  listar_usuarios as Listar_usuarios,
  deletar_usuario,
  editar_usuario,
  criar_funcionario,
} from "../router/Funcionario";

import { listar_cargos } from "../router/Cargo";
import Modal from "../components/Modal/Modal";
import Button from "../components/Button/Button";
import Input from "../components/Input/Input";

import {
  FontAwesomeIcon,
  faPenToSquare,
  faTrash,
  faCirclePlus,
} from "../icons/index";

import style from "./Funcionario.module.css";
export default function Funciotnario() {
  const [listFuncionarios, setListFuncoinarios] = useState([]);
  const [openModalExcluir, setOpenModalExcluir] = useState(false);

  const [openModalEditar, setOpenModalEditar] = useState(false);
  const [openModalCriarFuncionario, setOpenModalCriarFuncionario] =
    useState(false);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);

  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState("");
  const [cargos, setCargos] = useState([]);
  const [pesquisar, setPesquisar] = useState("");
  const [listFuncionariosPesquisar, setListFuncoinariosPesquisar] =
    useState(null);
  const [novoUsuario, setNovoUsuario] = useState({
    nome: "",
    email: "",
    senha: "",
    id_cargo: null, // <- inicialmente nulo
  });

  const [openModalMessages, setOpenModalMessages] = useState(false);
  const [message, setMessage] = useState("");
  const [requestSucess, setRequestSucess] = useState(false);

  useEffect(() => {
    const lista = async () => {
      const list = await Listar_usuarios();

      if (!list.sucesso) {
        setErro(list.mensagem);
        return;
      }
      setErro("");
      if (list) {
        setListFuncoinarios(list.data);
        console.log("Lista de funcionários:", list);
      } else {
        console.log("Nenhum funcionário encontrado ou token inválido");
      }
    };
    lista();
  }, []);

  useEffect(() => {
    if (cargos.length > 0 && !novoUsuario.id_cargo) {
      setNovoUsuario((prev) => ({ ...prev, id_cargo: cargos[0].id }));
    }
  }, [cargos]);

  const funcionariosFiltrados = listFuncionarios.filter((f) => {
    if (!pesquisar) return true; // se estiver vazio → mostra tudo

    const termo = pesquisar.toLowerCase();

    return (
      f.nome.toLowerCase().includes(termo) ||
      f.email.toLowerCase().includes(termo) ||
      f.cargo.toLowerCase().includes(termo)
    );
  });

  useEffect(() => {
    const listaCargos = async () => {
      const list = await listar_cargos();

      if (!list.sucesso) {
        // setErro(list.mensagem);
        console.log(list.mensagem);
        return;
      }
      // setErro("");
      if (list) {
        setCargos(list.data);
        console.log("Lista de cargos:", list);
      } else {
        console.log("Nenhum funcionário encontrado ou token inválido");
      }
    };
    listaCargos();
  }, []);

  function openModalDeletar(e, funcionario) {
    setUsuarioSelecionado(funcionario);
    setOpenModalExcluir(true);
  }

  function openModaleditar(e, funcionario) {
    e.preventDefault();

    setUsuarioSelecionado(funcionario);
    setOpenModalEditar(true);
  }

  function fecharModalExcluir(e) {
    setOpenModalExcluir(false);
    setUsuarioSelecionado(null);
  }

  function fecharModalEditar(e) {
    setOpenModalEditar(false);
    setUsuarioSelecionado(null);
  }
  const editarUsuario = async (e, usuarioSelecionado) => {
    e.preventDefault();
    const id_funcionario = usuarioSelecionado.id;

    const funcionario_update = {
      nome: usuarioSelecionado.nome,
      email: usuarioSelecionado.email,
      senha: usuarioSelecionado.senha,
      id_cargo: usuarioSelecionado.id_cargo,
    };
    const resultado = await editar_usuario(id_funcionario, funcionario_update);

    if (!resultado.sucesso) {
      setOpenModalMessages(true);
      setRequestSucess(false);
      setMessage(resultado.mensagem);
      return;
    }

    setOpenModalEditar(false);
    setTimeout(() => {
      setOpenModalMessages(true);
      setRequestSucess(true);
      setMessage("Criado com sucesso");
    }, 100);
  };

  const criarNovoFuncionario = async (e, funcionario) => {
    e.preventDefault();
    const novo_funcionario = {
      nome: funcionario.nome,
      email: funcionario.email,
      senha: funcionario.senha,
      id_cargo: funcionario.id_cargo,
    };
    const resultas = await criar_funcionario(novo_funcionario);

    if (!resultas.sucesso) {
      setOpenModalMessages(true);
      setRequestSucess(false);
      setMessage(resultas.mensagem);
      return;
    }

    setOpenModalCriarFuncionario(false);
    setTimeout(() => {
      setOpenModalMessages(true);
      setRequestSucess(true);
      setMessage("Criado com sucesso");
    }, 100);
  };

  const fecharModalErro = () => {
    setOpenModalMessages(false);
    setRequestSucess(null);
    setMessage("");
  };
  const fecharModalNovoFuncionario = () => {
    setOpenModalCriarFuncionario(false);
  };

  const deletarUsuario = async (usuarioId) => {
    const resultado = await deletar_usuario(usuarioId);

    if (!resultado.sucesso) {
      setOpenModalMessages(true);

      setRequestSucess(false);
      setMessage(resultado.mensagem);
      return;
    }

    setListFuncoinarios((prev) => prev.filter((f) => f.id !== usuarioId));

    setOpenModalExcluir(false);
    setOpenModalMessages(true);
    setRequestSucess(true);
    setMessage("Excluido com sucesso");
  };
  const openModalcriarNovoFuncionario = async (e) => {
    e.preventDefault(e);
    console.log("novo");
    setOpenModalCriarFuncionario(true);
  };

  return (
    <div className={style.page}>
      <h1>Funcionario</h1>

      <Input
        type="text"
        id_input="search"
        name="search"
        placeholder="search"
        text=""
        className={style.modalInput}
        onChange={(e) => setPesquisar(e.target.value)}
      />
      <Button
        text={
          <span className={style.textoBotao}>
            <FontAwesomeIcon icon={faCirclePlus} />
            <span>Criar</span>
          </span>
        }
        onClick={(e) => openModalcriarNovoFuncionario(e)}
        button_style={style.btnNovo}
      />

      {funcionariosFiltrados.length > 0 ? (
        <div className={style.listaContainer}>
          {funcionariosFiltrados.map((funcionario) => (
            <div key={funcionario.id} className={style.cardFuncionario}>
              <div className={style.info}>
                <span>
                  <strong>Nome:</strong> {funcionario.nome}
                </span>
                <span>
                  <strong>Email:</strong> {funcionario.email}
                </span>
                <span>
                  <strong>Cargo:</strong> {funcionario.cargo}
                </span>
              </div>

              <div className={style.acoes}>
                <Button
                  text={
                    <span className={style.textoBotao}>
                      <FontAwesomeIcon icon={faPenToSquare} /> Editar
                    </span>
                  }
                  button_style={style.btnEditar}
                  onClick={(e) => openModaleditar(e, funcionario)}
                />

                <Button
                  text={
                    <span className={style.textoBotao}>
                      <FontAwesomeIcon icon={faTrash} /> Deletar
                    </span>
                  }
                  button_style={style.btnDeletar}
                  onClick={(e) => openModalDeletar(e, funcionario)}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <span className={style.emptyMessage}>
          Nenhum funcionário encontrado
        </span>
      )}

      <Modal isOpen={openModalExcluir}>
        <div className={style.modalContent}>
          <h2 className={style.modalTitle}>
            Deseja realmente excluir esse funcionário?
          </h2>

          {mensagem && (
            <p
              className={`${style.modalMessage} ${
                tipoMensagem === "erro" ? style.erro : style.sucesso
              }`}
            >
              {mensagem}
            </p>
          )}

          <div className={style.modalButtons}>
            <Button
              button_style={style.cancelar}
              text="Cancelar"
              onClick={fecharModalExcluir}
            />
            <Button
              button_style={style.confirmar}
              text="Confirmar"
              onClick={() => deletarUsuario(usuarioSelecionado.id)}
            />
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={openModalEditar}
        extra_class_content={style.modal_content_edith}
      >
        {usuarioSelecionado && (
          <form className={style.modalForm}>
            <h2 className={style.modalTitle}>Editar</h2>
            <Input
              type="text"
              id_input="nome"
              name="nome"
              placeholder="Nome do usuário"
              value={usuarioSelecionado.nome}
              text="Usuário"
              className={style.modalInput}
              onChange={(e) =>
                setUsuarioSelecionado({
                  ...usuarioSelecionado,
                  nome: e.target.value,
                })
              }
            />

            <select
              className={style.modalSelect}
              value={usuarioSelecionado.id_cargo}
              onChange={(e) =>
                setUsuarioSelecionado({
                  ...usuarioSelecionado,
                  id_cargo: Number(e.target.value),
                })
              }
            >
              {cargos.map((cargo) => (
                <option key={cargo.id} value={cargo.id}>
                  {cargo.nome}
                </option>
              ))}
            </select>

            <Input
              type="text"
              id_input="email"
              name="email"
              placeholder="Email"
              value={usuarioSelecionado.email}
              text="Email"
              className={style.modalInput}
              onChange={(e) =>
                setUsuarioSelecionado({
                  ...usuarioSelecionado,
                  email: e.target.value,
                })
              }
            />

            <Input
              type="password"
              id_input="password"
              name="password"
              placeholder="Senha"
              value={usuarioSelecionado.senha || ""}
              text="Senha"
              className={style.modalInput}
              onChange={(e) =>
                setUsuarioSelecionado({
                  ...usuarioSelecionado,
                  senha: e.target.value,
                })
              }
            />

            <div className={style.containerButtonEditar}>
              <Button
                text="Confirmar"
                onClick={(e) => editarUsuario(e, usuarioSelecionado)}
                button_style={style.buttonEditarConfirmar}
              />
              <Button
                button_style={style.buttonEditarCancelar}
                text="Cancelar"
                onClick={(e) => fecharModalEditar(e)}
              />
            </div>
          </form>
        )}
      </Modal>

      <Modal
        isOpen={openModalCriarFuncionario}
        extra_class_content={style.modal_content_edith}
      >
        <form className={style.modalForm}>
          <h3 className={style.modalTitle}>Criar novo</h3>
          <Input
            type="text"
            id_input="nome"
            name="nome"
            placeholder="nome do usuario"
            text="Usuário"
            className={style.modalInput}
            onChange={(e) =>
              setNovoUsuario({
                ...novoUsuario,
                nome: e.target.value,
              })
            }
          />

          <select
            className={style.modalSelect}
            value={novoUsuario?.id_cargo || ""}
            onChange={(e) =>
              setNovoUsuario({
                ...novoUsuario,
                id_cargo: Number(e.target.value),
              })
            }
          >
            {cargos.map((cargo) => (
              <option key={cargo.id} value={cargo.id}>
                {cargo.nome}
              </option>
            ))}
          </select>

          <Input
            type="text"
            id_input="email"
            name="email"
            placeholder="email"
            text="Email"
            className={style.modalInput}
            onChange={(e) =>
              setNovoUsuario({
                ...novoUsuario,
                email: e.target.value,
              })
            }
          />

          <Input
            type="password"
            id_input="password"
            name="password"
            placeholder="senha"
            text="Senha"
            className={style.modalInput}
            onChange={(e) =>
              setNovoUsuario({
                ...novoUsuario,
                senha: e.target.value,
              })
            }
          />

          <div className={style.containerButtonEditar}>
            <Button
              text="criar"
              onClick={(e) => criarNovoFuncionario(e, novoUsuario)}
              button_style={style.buttonEditarConfirmar}
            />
            <Button
              button_style={style.buttonEditarCancelar}
              text="cancelar"
              onClick={(e) => fecharModalNovoFuncionario(e)}
            />
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={openModalMessages}
        extra_class_content={style.modalMessages}
      >
        <span style={{ color: requestSucess ? "green" : "red" }}>
          {message}
        </span>

        <Button
          button_style=""
          text="fechar"
          onClick={(e) => fecharModalErro()}
        />
      </Modal>
    </div>
  );
}
