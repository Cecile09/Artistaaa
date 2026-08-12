const { DataTypes } = require("sequelize");
const sequelize = require("../config/bd");

const artista = sequelize.define(
  "Artista",
  {
    nome: {
      type: DataTypes.STRING,
    },
    anoDeNascimento: {
      type: DataTypes.DATE,
    },
    foto: {
      type: DataTypes.TEXT,
    },
    emAtividade: {
      type: DataTypes.BOOLEAN,
    },
  },
  {
    tableName: "Artista",
    timestamps: true,
  },
);

module.exports = artista;
