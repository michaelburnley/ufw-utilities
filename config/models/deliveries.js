import { DataTypes } from "sequelize";

export default {
  attributes: {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
    },
    date: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    deliveryTime: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    deliveryAddress: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    notes: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  options: {
    modelName: "deliveries",
  },
};
