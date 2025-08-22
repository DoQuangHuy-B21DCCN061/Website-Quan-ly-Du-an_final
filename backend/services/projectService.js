const projectModel = require('../models/projectModel');
const experienceService = require('./experienceService');

exports.getAll = async () => {
    return await projectModel.getAll();
};

exports.getById = async (id) => {
    return await projectModel.getById(id);
};

exports.create = async (data) => {
    return await projectModel.create(data);
};

exports.update = async (id, data) => {
    return await projectModel.update(id, data);
};

exports.delete = async (id) => {
    return await projectModel.delete(id);
};

exports.getMembers = async (projectId) => {
    return await projectModel.getMembers(projectId);
};

exports.addMember = async (projectId, employeeId, role = null, joinDate = null) => {
    return await projectModel.addMember(projectId, employeeId, role, joinDate);
};

exports.removeMember = async (projectId, employeeId) => {
    return await projectModel.removeMember(projectId, employeeId);
};

exports.updateMemberRole = async (projectId, employeeId, role) => {
    return await projectModel.updateMemberRole(projectId, employeeId, role);
};

exports.findSuitableEmployees = async (centerId, techStackId, minExperienceMonths = 0) => {
    return await experienceService.getEmployeesByCenterAndExperience(centerId, techStackId, minExperienceMonths);
};

exports.getProjectStatsByCenter = async (centerId) => {
    // Hàm này cần truy vấn động
    const { poolPromise, sql } = require('../db');
    const pool = await poolPromise;
    let query = `
        SELECT 
            p.id,
            p.name,
            p.description,
            ps.name AS status_name,
            COUNT(pm.employeesid) AS member_count,
            c.name AS client_name,
            pt.name AS type_name
        FROM projects p
        LEFT JOIN project_status ps ON p.project_statusid = ps.id
        LEFT JOIN projects_members pm ON p.id = pm.projectsid
        LEFT JOIN employees e ON pm.employeesid = e.id
        LEFT JOIN centers_employees ce ON e.id = ce.employeesid
        LEFT JOIN clients c ON p.clientsid = c.id
        LEFT JOIN project_types pt ON p.project_typesid = pt.id
    `;
    if (centerId) {
        query += ` WHERE ce.centersid = @centerId`;
    }
    query += ` GROUP BY p.id, p.name, p.description, ps.name, c.name, pt.name ORDER BY p.id DESC`;
    const result = await pool.request()
        .input('centerId', sql.Int, centerId)
        .query(query);
    return result.recordset;
};
