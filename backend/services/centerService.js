const centerModel = require('../models/centerModel');

exports.getAllCenters = async () => {
    return await centerModel.getAllCenters();
};

exports.getCenterById = async (id) => {
    return await centerModel.getCenterById(id);
};

exports.createCenter = async (center) => {
    return await centerModel.createCenter(center);
};

exports.updateCenter = async (id, center) => {
    return await centerModel.updateCenter(id, center);
};

exports.deleteCenter = async (id) => {
    return await centerModel.deleteCenter(id);
};
