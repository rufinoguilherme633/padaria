const { Sequelize, sequelize } = require("../database/dbMysql");

const ProdutoVenda = sequelize.define(
  "produto_venda",
  {
    id: {
      type: Sequelize.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    quantidade: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
    },
    id_produto: {
      type: Sequelize.BIGINT,
      allowNull: false,
    },
    id_venda: {
      type: Sequelize.BIGINT,
      allowNull: false,
    },
  },
  {
    tableName: "produto_venda",
    timestamps: true,
  }
);

module.exports = ProdutoVenda;
