const clientModel = require('../models/clientModel');

exports.getAllClients = async () => {
    return await clientModel.getAllClients();
};

exports.getClientById = async (id) => {
    return await clientModel.getClientById(id);
};

exports.createClient = async (client) => {
    return await clientModel.createClient(client);
};

exports.updateClient = async (id, client) => {
    return await clientModel.updateClient(id, client);
};

exports.deleteClient = async (id) => {
    return await clientModel.deleteClient(id);
};
