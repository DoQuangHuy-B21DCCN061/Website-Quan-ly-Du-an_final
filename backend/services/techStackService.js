const techStackModel = require('../models/techStackModel');

exports.getAll = async () => {
    return await techStackModel.getAll();
};

exports.getById = async (id) => {
    return await techStackModel.getById(id);
};

exports.create = async (data) => {
    return await techStackModel.create(data);
};

exports.update = async (id, data) => {
    return await techStackModel.update(id, data);
};

exports.delete = async (id) => {
    return await techStackModel.delete(id);
};
