const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const Menu = sequelize.define(
  "Menu",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nama: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    kategori: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    harga: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "menus",
    timestamps: true,
  }
);

module.exports = Menu;
