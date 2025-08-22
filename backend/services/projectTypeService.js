const projectTypeModel = require('../models/projectTypeModel');

exports.getAll = async () => {
    return await projectTypeModel.getAll();
};

exports.getById = async (id) => {
    return await projectTypeModel.getById(id);
};

exports.create = async (data) => {
    return await projectTypeModel.create(data);
};

exports.update = async (id, data) => {
    return await projectTypeModel.update(id, data);
};

exports.delete = async (id) => {
    return await projectTypeModel.delete(id);
};
