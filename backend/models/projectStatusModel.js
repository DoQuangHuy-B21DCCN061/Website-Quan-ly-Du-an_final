const { poolPromise, sql } = require('../db');

exports.getAll = async () => {
    const pool = await poolPromise;
    const result = await pool.request()
        .query('SELECT id, name, description, status, project_typesid FROM project_status ORDER BY id');
    return result.recordset;
};

exports.getById = async (id) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT id, name, description, status, project_typesid FROM project_status WHERE id = @id');
    return result.recordset[0];
};

exports.create = async ({ name, description, status, project_typesid }) => {
    const pool = await poolPromise;
    await pool.request()
        .input('name', sql.VarChar(256), name)
        .input('description', sql.VarChar(2048), description || '')
        .input('status', sql.VarChar(256), status || 'Active')
        .input('project_typesid', sql.Int, project_typesid || null)
        .query('INSERT INTO project_status (name, description, status, project_typesid) VALUES (@name, @description, @status, @project_typesid)');
    const result = await pool.request()
        .input('name', sql.VarChar(256), name)
        .query('SELECT TOP 1 * FROM project_status WHERE name = @name ORDER BY id DESC');
    return result.recordset[0];
};

exports.update = async (id, { name, description, status, project_typesid }) => {
    const pool = await poolPromise;
    await pool.request()
        .input('id', sql.Int, id)
        .input('name', sql.VarChar(256), name)
        .input('description', sql.VarChar(2048), description || '')
        .input('status', sql.VarChar(256), status || 'Active')
        .input('project_typesid', sql.Int, project_typesid || null)
        .query('UPDATE project_status SET name = @name, description = @description, status = @status, project_typesid = @project_typesid WHERE id = @id');
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM project_status WHERE id = @id');
    return result.recordset[0];
};

exports.delete = async (id) => {
    const pool = await poolPromise;

    const checkResult = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT COUNT(*) as count FROM projects WHERE project_statusid = @id');
    if (checkResult.recordset[0].count > 0) {
        throw new Error('Cannot delete project status that is being used by projects');
    }

    await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM project_status WHERE id = @id');
    return true;
};
