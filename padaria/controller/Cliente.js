const express = require("express");

const router = express.Router();
const jwt = require("jsonwebtoken");
const FuncionarioModel = require("../models/Funcionario");
const {
  criar_cliente,
  lista_cliente,
  atualizar_cliente,
} = require("../service/Cliente");

function checkToken(req, res, next) {
  const authHEaderv = req.headers["authorization"];

  const token = authHEaderv && authHEaderv.split(" ")[1];

  if (!token) {
    return res
      .status(403)
      .json({ message: "acesso negado, token inexistente" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET);
    req.userToken = decoded;
    next();
  } catch (error) {
    res.status(400).json({ message: "token invalido" } + error);
  }
}

async function checkIdToken(req, res, next) {
  try {
    const userId = req.userToken.id;

    const existUser = await FuncionarioModel.findOne({ where: { id: userId } });

    if (!existUser) {
      res.status(400).json({ message: "usuario não existe ou token invalido" });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: "Erro interno" + error });
  }
}

async function checkAdministrator(req, res, next) {
  try {
    const userId = req.userToken.id;
    const existUser = await FuncionarioModel.findOne({ where: { id: userId } });

    if (existUser.id_cargo != 1) {
      res
        .status(403)
        .json({
          message: "usuario não tem permissão para fazer essa requisição",
        });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: "Erro interno" + error });
  }
}

router.post("/", checkToken, checkIdToken, async (req, res) => {
  const novo_cliente = {
    nome: req.body.nome,
    endereco: req.body.endereco,
    telefone: req.body.endereco,
    limite_fiado: req.body.limite_fiado,
    id_status_cliente: req.body.id_status_cliente,
  };

  const results = await criar_cliente(novo_cliente);

  if (results.sucesso) {
    res.status(results.status_code).json({ data: results.data });
  } else {
    res.status(results.status_code).json({ error: results.message });
  }
});

router.get("/list", checkToken, checkIdToken, async (req, res) => {
  const results = await lista_cliente();

  if (results.sucesso) {
    res.status(results.status_code).json(results.data);
  } else {
    res.status(results.status_code).json({ error: results.message });
  }
});

router.get("/", (req, res) => {});

router.get("/", (req, res) => {});

router.delete("/", (req, res) => {});

router.put("/:id", checkToken, checkIdToken, async (req, res) => {
  const id_cliente = req.params.id;

  if (!id_cliente || typeof id_cliente === undefined || id_cliente === null) {
   
     res.status(401).json({ error: "id_cliente + não pode ser vazio"});
  } else {
  }

  const cliente_update = {
    nome: req.body.nome,
    endereco: req.body.endereco,
    telefone: req.body.telefone,
    limite_fiado: req.body.limite_fiado,
    id_status: req.body.id_status,
  };

  console.log(cliente_update);
  const results = await atualizar_cliente(id_cliente, cliente_update);

  if (results.sucesso) {
    res.status(results.status_code).json({ data: results.data });
  } else {
    res.status(results.status_code).json({ error: results.message });
  }
});

module.exports = router;
