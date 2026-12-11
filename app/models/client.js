"use strict";

const { Model} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Client extends Model {
    static associate(models) {
     
    }
  }
  Client.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    clientName: {
      type: DataTypes.STRING,
      allowNull: false
    },

    clientEmail: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true
      }
    },

    clientPhone: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        is: /^[0-9]{10}$/ // Validates that the phone number is 10 digits
      }
    },
    clientAddress: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [10, 255] // Validates that the address is between 10 and 255 characters
      }
    }
  }, {
    sequelize,
    modelName: 'Client',
    tableName: 'clients',
    timestamps: false
  });

  return Client;
}