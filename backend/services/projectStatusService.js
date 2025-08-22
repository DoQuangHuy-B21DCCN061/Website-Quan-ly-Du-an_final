const projectStatusModel = require('../models/projectStatusModel');

exports.getAll = async () => {
    return await projectStatusModel.getAll();
};

exports.getById = async (id) => {
    return await projectStatusModel.getById(id);
};

exports.create = async (data) => {
    return await projectStatusModel.create(data);
};

exports.update = async (id, data) => {
    return await projectStatusModel.update(id, data);
};

exports.delete = async (id) => {
    return await projectStatusModel.delete(id);
};
