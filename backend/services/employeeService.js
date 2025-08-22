const employeeModel = require('../models/employeeModel');

exports.getAll = async () => {
    return await employeeModel.getAll();
};

exports.getById = async (id) => {
    return await employeeModel.getById(id);
};

exports.create = async (data) => {
    return await employeeModel.create(data);
};

exports.update = async (id, data) => {
    return await employeeModel.update(id, data);
};

exports.remove = async (id) => {
    return await employeeModel.remove(id);
};
