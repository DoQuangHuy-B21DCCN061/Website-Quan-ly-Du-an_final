const experienceModel = require('../models/experienceModel');

exports.getEmployeeExperience = async (employeeId) => {
    return await experienceModel.getEmployeeExperience(employeeId);
};

exports.updateEmployeeExperience = async (employeeId, techStackId, months, framework = '') => {
    return await experienceModel.updateEmployeeExperience(employeeId, techStackId, months, framework);
};

exports.getEmployeesByCenterAndExperience = async (centerId, techStackId, minMonths = 0) => {
    return await experienceModel.getEmployeesByCenterAndExperience(centerId, techStackId, minMonths);
};

exports.getExperienceStatsByCenter = async (centerId) => {
    return await experienceModel.getExperienceStatsByCenter(centerId);
};

exports.getAllTechStacks = async () => {
    return await experienceModel.getAllTechStacks();
};
