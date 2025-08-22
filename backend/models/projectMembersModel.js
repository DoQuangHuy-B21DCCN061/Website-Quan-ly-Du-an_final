const { poolPromise, sql } = require('../db');

exports.getMembersByProject = async (projectId) => {
    const pool = await poolPromise;
    const r = await pool.request()
        .input('projectId', sql.Int, projectId)
        .query(`SELECT pm.projectsid, pm.employeesid, e.name, e.email, e.phone_number
            FROM projects_members pm
            JOIN employees e ON pm.employeesid = e.id
            WHERE pm.projectsid = @projectId`);
    return r.recordset;
};

exports.addMember = async (projectId, employeesid, role = null, join_date = null) => {
    const pool = await poolPromise;
    await pool.request()
        .input('projectId', sql.Int, projectId)
        .input('', sql.Int,)
        .input('role', sql.VarChar(25), role)
        .input('join_date', sql.Date, join_date)
        .query(`INSERT INTO projects_members (projectsid, employeesid, role, join_date)
            VALUES (@projectId, @, @role, @join_date)`);
};

exports.removeMember = async (projectId,) => {
    const pool = await poolPromise;
    await pool.request()
        .input('projectId', sql.Int, projectId)
        .input('', sql.Int,)
        .query('DELETE FROM projects_members WHERE projectsid = @projectId AND employeesid = @');
};
