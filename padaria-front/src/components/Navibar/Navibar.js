import { Link, Navigate } from "react-router-dom";
import style from "./Navibar.module.css";
import { use, useState } from "react";
import {
  FontAwesomeIcon,
  faArrowRightFromBracket,
  faUser,
} from "../../icons/index";
import Button from "../Button/Button";
import Modal from "../Modal/Modal";
import { useNavigate } from "react-router-dom";
export default function Navibar() {
  const navigate = useNavigate();

  const [openModalLogour, setOpenModalLogour] = useState(false);
  const user = JSON.parse(localStorage.getItem("userData"));
  const nome_usuario = user.nome.split(" ")[0];
  console.log(user);
  const linksAdmin = [
    { to: "/dashboard/home", page: "Home" },
    { to: "/dashboard/venda", page: "Venda" },
    { to: "/dashboard/relatorio", page: "Relatório" },
    { to: "/dashboard/funcionario", page: "Funcionário" },
    { to: "/dashboard/cliente", page: "Cliente" },
  ];

  const linksUser = [
    { to: "/dashboard/venda", page: "Venda" },
    { to: "/dashboard/cliente", page: "Cliente" },
  ];

  const links = user?.cargo === "Administrador" ? linksAdmin : linksUser;
  const home = user?.cargo === "Administrador" ? linksAdmin[0] : linksUser[0];

  const abrirModal = (e) => {
    e.preventDefault();
    setOpenModalLogour(true);
  };
  const fecharModal = (e) => {
    e.preventDefault();
    setOpenModalLogour(false);
  };

  const logount = (e) => {
    e.preventDefault();
    localStorage.setItem("userData", JSON.stringify(""));
    navigate("/");
  };

  return (
    <>
      <nav className={style.navbar}>
        {home && (
          <Link to={home.to}>
            <FontAwesomeIcon icon={faUser} /> {nome_usuario}
          </Link>
        )}

        <ul className={style.menuList}>
          {links.map((link) => (
            <li key={link.to} className={style.menu_item}>
              <Link to={link.to} className={style.menu_link}>
                {link.page}
              </Link>
            </li>
          ))}
        </ul>

        <Button
          text={
            <>
              <FontAwesomeIcon icon={faArrowRightFromBracket} /> Sair
            </>
          }
          onClick={(e) => abrirModal(e)}
        />
      </nav>

      <Modal isOpen={openModalLogour} extra_class_content={style.modalForm}>
        <h2>Deseja sair</h2>

        <div className={style.containerButtonSair}>
          <Button
            text="Confirmar"
            onClick={(e) => logount(e)}
            button_style={style.buttonConfirmar}
          />
          <Button
            text="Cancelar"
            onClick={(e) => fecharModal(e)}
            button_style={style.buttonCancelar}
          />
        </div>
      </Modal>
    </>
  );
}
