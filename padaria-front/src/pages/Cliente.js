import { useState, useEffect } from "react";
import {
  listar_cliente as Listar_clientes,
  deletar_cliente,
  editar_cliente,
  criar_cliente,
} from "../router/Cliente.js";

import { listar_status_cliete } from "../router/StatusCliente.js";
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
export default function Cliente() {
  const [listClientes, setListClientes] = useState([]);
  const [openModalExcluir, setOpenModalExcluir] = useState(false);

  const [openModalEditar, setOpenModalEditar] = useState(false);
  const [openModalCriarcliente, setOpenModalCriarcliente] = useState(false);
  const [clienteSelecionado, setClienteSelecionado] = useState(null);

  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState("");
  const [statusCliente, setstatusCliente] = useState([]);
  const [pesquisar, setPesquisar] = useState("");
  const [listClientesPesquisar, setListClientesPesquisar] = useState(null);
  const [novoUsuario, setNovoUsuario] = useState({
    nome: "",
    endereco: "",
    telefone: "",
    status_cliente: null,
  });

  const [openModalMessages, setOpenModalMessages] = useState(false);
  const [message, setMessage] = useState("");
  const [requestSucess, setRequestSucess] = useState(false);

  useEffect(() => {
    const lista = async () => {
      const list = await Listar_clientes();

      if (!list.sucesso) {
        setErro(list.mensagem);
        return;
      }
      setErro("");
      if (list) {
        setListClientes(list.data);
        console.log("Lista de cliente:", list);
      } else {
        console.log("Nenhum cliente encontrado ou token inválido");
      }
    };
    lista();
  }, []);

  useEffect(() => {
    if (statusCliente.length > 0 && !novoUsuario.status_cliente) {
      setNovoUsuario((prev) => ({
        ...prev,
        status_cliente: statusCliente[0].id,
      }));
    }
  }, [statusCliente]);

  const clientesFiltrados = listClientes.filter((f) => {
    if (!pesquisar) return true; // se estiver vazio → mostra tudo

    const termo = pesquisar.toLowerCase();

    return (
      f.nome.toLowerCase().includes(termo) ||
      f.endereco.toLowerCase().includes(termo) ||
      f.telefone.toLowerCase().includes(termo) ||
      f.limite_fiado.toLowerCase().includes(termo) ||
      f.status_cliente.toLowerCase().includes(termo)
    );
  });

  useEffect(() => {
    const listastatusCliente = async () => {
      const list = await listar_status_cliete();

      if (!list.sucesso) {
        // setErro(list.mensagem);
        console.log(list.mensagem);
        return;
      }
      // setErro("");
      if (list) {
        setstatusCliente(list.data);
        console.log("Lista de statusCliente:", list);
      } else {
        console.log("Nenhum funcionário encontrado ou token inválido");
      }
    };
    listastatusCliente();
  }, []);

  function openModalDeletar(e, cliente) {
    setClienteSelecionado(cliente);
    setOpenModalExcluir(true);
  }

  function openModaleditar(e, cliente) {
    e.preventDefault();

    setClienteSelecionado(cliente);
    setOpenModalEditar(true);
  }

  function fecharModalExcluir(e) {
    setOpenModalExcluir(false);
    setClienteSelecionado(null);
  }

  function fecharModalEditar(e) {
    setOpenModalEditar(false);
    setClienteSelecionado(null);
  }
  const editarCliente = async (e, clienteSelecionado) => {
    e.preventDefault();

    console.log("dados clientes" + clienteSelecionado)

    const id_cliente = clienteSelecionado.id;

    const cliente_update = {
      nome: clienteSelecionado.nome,
      endereco: clienteSelecionado.endereco,
      telefone: clienteSelecionado.telefone,
      limite_fiado: clienteSelecionado.limite_fiado,
      status_cliente: clienteSelecionado.status_cliente,
    };

    const resultado = await editar_cliente(id_cliente, cliente_update);
    console.log(id_cliente, cliente_update)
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

  const criarNovocliente = async (e, cliente) => {


    e.preventDefault();
    const novo_cliente = {
      nome: cliente.nome,
      endereco: cliente.endereco,
      telefone: cliente.telefone,
      limite_fiado: cliente.limite_fiado,
      id_status_cliente: cliente.status_cliente,
    };
    console.log(cliente)
         console.log(novo_cliente)
    const resultas = await criar_cliente(novo_cliente);

    if (!resultas.sucesso) {
      setOpenModalMessages(true);
      setRequestSucess(false);
      setMessage(resultas.mensagem);
      return;
    }

    setOpenModalCriarcliente(false);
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
  const fecharModalNovocliente = () => {
    setOpenModalCriarcliente(false);
  };

  const deletarUsuario = async (usuarioId) => {
    const resultado = await deletar_cliente(usuarioId);

    if (!resultado.sucesso) {
      setOpenModalMessages(true);

      setRequestSucess(false);
      setMessage(resultado.mensagem);
      return;
    }

    setListClientes((prev) => prev.filter((f) => f.id !== usuarioId));

    setOpenModalExcluir(false);
    setOpenModalMessages(true);
    setRequestSucess(true);
    setMessage("Excluido com sucesso");
  };
  const openModalcriarNovocliente = async (e) => {
    e.preventDefault(e);
    console.log("novo");
    setOpenModalCriarcliente(true);
  };

  return (
    <div className={style.page}>
      <h1>Clientes</h1>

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
        onClick={(e) => openModalcriarNovocliente(e)}
        button_style={style.btnNovo}
      />

      {clientesFiltrados.length > 0 ? (
        <div className={style.listaContainer}>
          {clientesFiltrados.map((cliente) => (
            <div key={cliente.id} className={style.cardcliente}>
              <div className={style.info}>
                <span>
                  <strong>Nome:</strong> {cliente.nome}
                </span>
                <span>
                  <strong>Endereco:</strong> {cliente.endereco}
                </span>
                <span>
                  <strong>Telefone:</strong> {cliente.telefone}
                </span>

                <span>
                  <strong>Limite Fiado:</strong> {cliente.limite_fiado}
                </span>
                <span>
                  <strong>Telefone:</strong> {cliente.telefone}
                </span>
                <span>
                  <strong>Status:</strong> {cliente.status_cliente}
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
                  onClick={(e) => openModaleditar(e, cliente)}
                />

                <Button
                  text={
                    <span className={style.textoBotao}>
                      <FontAwesomeIcon icon={faTrash} /> Deletar
                    </span>
                  }
                  button_style={style.btnDeletar}
                  onClick={(e) => openModalDeletar(e, cliente)}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <span className={style.emptyMessage}>Nenhum cliente encontrado</span>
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
              onClick={() => deletarUsuario(clienteSelecionado.id)}
            />
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={openModalEditar}
        extra_class_content={style.modal_content_edith}
      >
        {clienteSelecionado && (
          <form className={style.modalForm}>
            <h2 className={style.modalTitle}>Editar Cliente</h2>

            <Input
              type="text"
              id_input="nome"
              name="nome"
              placeholder="Nome do cliente"
              value={clienteSelecionado.nome}
              text="Nome"
              className={style.modalInput}
              onChange={(e) =>
                setClienteSelecionado({
                  ...clienteSelecionado,
                  nome: e.target.value,
                })
              }
            />

            <Input
              type="text"
              id_input="endereco"
              name="endereco"
              placeholder="Endereço"
              value={clienteSelecionado.endereco}
              text="Endereço"
              className={style.modalInput}
              onChange={(e) =>
                setClienteSelecionado({
                  ...clienteSelecionado,
                  endereco: e.target.value,
                })
              }
            />

            <Input
              type="text"
              id_input="telefone"
              name="telefone"
              placeholder="Telefone"
              value={clienteSelecionado.telefone}
              text="Telefone"
              className={style.modalInput}
              onChange={(e) =>
                setClienteSelecionado({
                  ...clienteSelecionado,
                  telefone: e.target.value,
                })
              }
            />

            <Input
              type="number"
              id_input="limite_fiado"
              name="limite_fiado"
              placeholder="Limite fiado"
              value={clienteSelecionado.limite_fiado}
              text="Limite fiado (R$)"
              className={style.modalInput}
              onChange={(e) =>
                setClienteSelecionado({
                  ...clienteSelecionado,
                  limite_fiado: e.target.value,
                })
              }
            />

            <select
              className={style.modalSelect}
              value={clienteSelecionado.id_status_cliente}
              onChange={(e) =>
                setClienteSelecionado({
                  ...clienteSelecionado,
                  id_status_cliente: Number(e.target.value),
                })
              }
            >
              {
                statusCliente.map((status) => (
                  <option key={status.id} value={status.id}>
                    {status.nome}
                  </option>
                ))}
            </select>

            <div className={style.containerButtonEditar}>
              <Button
                text="Confirmar"
                onClick={(e) => editarCliente(e, clienteSelecionado)}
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
        isOpen={openModalCriarcliente}
        extra_class_content={style.modal_content_edith}
      >
        <form className={style.modalForm}>
          <h3 className={style.modalTitle}>Criar novo</h3>
          <Input
            type="text"
            id_input="nome"
            name="nome"
            placeholder="nome"
            text="nome"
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
            value={novoUsuario?.status_cliente || ""}
            onChange={(e) =>
              setNovoUsuario({
                ...novoUsuario,
                status_cliente: Number(e.target.value),
              })
            }
          >
            {statusCliente.map((status) => (
              <option key={status.id} value={status.id}>
                {status.nome}
              </option>
            ))}
          </select>

          <Input
            type="text"
            id_input="endereco"
            name="email"
            placeholder="endereco"
            text="endereco"
            className={style.modalInput}
            onChange={(e) =>
              setNovoUsuario({
                ...novoUsuario,
                endereco: e.target.value,
              })
            }
          />

          <Input
            type="text"
            id_input="telefone"
            name="telefone"
            placeholder="telefone"
            text="telefone"
            className={style.modalInput}
            onChange={(e) =>
              setNovoUsuario({
                ...novoUsuario,
                telefone: e.target.value,
              })
            }
          />

          <Input
            type="number"
            id_input="limite_fiado"
            name="limite_fiado"
            placeholder="Limite fiado"
            text="Limite fiado (R$)"
            className={style.modalInput}
            onChange={(e) =>
              setNovoUsuario({
                ...novoUsuario,
                limite_fiado: e.target.value,
              })
            }
          />

          <div className={style.containerButtonEditar}>
            <Button
              text="criar"
              onClick={(e) => criarNovocliente(e, novoUsuario)}
              button_style={style.buttonEditarConfirmar}
            />
            <Button
              button_style={style.buttonEditarCancelar}
              text="cancelar"
              onClick={(e) => fecharModalNovocliente(e)}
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
