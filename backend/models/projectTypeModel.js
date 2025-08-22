const { poolPromise, sql } = require('../db');

exports.getAll = async () => {
    const pool = await poolPromise;
    const result = await pool.request()
        .query('SELECT id, name, description FROM project_types ORDER BY name');
    return result.recordset;
};

exports.getById = async (id) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT id, name, description FROM project_types WHERE id = @id');
    return result.recordset[0];
};

exports.create = async ({ name, description }) => {
    const pool = await poolPromise;
    await pool.request()
        .input('name', sql.VarChar(256), name)
        .input('description', sql.VarChar(sql.MAX), description || '')
        .query('INSERT INTO project_types (name, description) VALUES (@name, @description)');
    const result = await pool.request()
        .input('name', sql.VarChar(256), name)
        .query('SELECT TOP 1 * FROM project_types WHERE name = @name ORDER BY id DESC');
    return result.recordset[0];
};

exports.update = async (id, { name, description }) => {
    const pool = await poolPromise;
    await pool.request()
        .input('id', sql.Int, id)
        .input('name', sql.VarChar(256), name)
        .input('description', sql.VarChar(sql.MAX), description || '')
        .query('UPDATE project_types SET name = @name, description = @description WHERE id = @id');
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM project_types WHERE id = @id');
    return result.recordset[0];
};

exports.delete = async (id) => {
    const pool = await poolPromise;
    // Check if project type is being used
    const checkResult = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT COUNT(*) as count FROM projects WHERE project_typesid = @id');
    if (checkResult.recordset[0].count > 0) {
        throw new Error('Cannot delete project type that is being used by projects');
    }
    // Delete the project type
    await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM project_types WHERE id = @id');
    return true;
};
