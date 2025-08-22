const { poolPromise, sql } = require('../db');

exports.getAll = async () => {
    const pool = await poolPromise;
    const r = await pool.request().query('SELECT id, name, description, status FROM tech_stacks ORDER BY id');
    return r.recordset;
};

exports.getById = async (id) => {
    const pool = await poolPromise;
    const r = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT id, name, description, status FROM tech_stacks WHERE id=@id');
    return r.recordset[0];
};

exports.create = async ({ name, description, status }) => {
    const pool = await poolPromise;
    await pool.request()
        .input('name', sql.VarChar, name)
        .input('description', sql.VarChar, description)
        .input('status', sql.VarChar, status)
        .query('INSERT INTO tech_stacks (name, description, status) VALUES (@name,@description,@status)');
    const result = await pool.request()
        .input('name', sql.VarChar, name)
        .query('SELECT TOP 1 * FROM tech_stacks WHERE name = @name ORDER BY id DESC');
    return result.recordset[0];
};

exports.update = async (id, { name, description, status }) => {
    const pool = await poolPromise;
    await pool.request()
        .input('id', sql.Int, id)
        .input('name', sql.VarChar, name)
        .input('description', sql.VarChar, description)
        .input('status', sql.VarChar, status)
        .query('UPDATE tech_stacks SET name=@name, description=@description, status=@status WHERE id=@id');
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM tech_stacks WHERE id = @id');
    return result.recordset[0];
};

exports.delete = async (id) => {
    const pool = await poolPromise;
    // Check if tech stack exists
    const checkResult = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT id FROM tech_stacks WHERE id = @id');
    if (checkResult.recordset.length === 0) return false;
    // Clean up dependencies to avoid FK violations
    await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM tech_stacks_employees WHERE tech_stacksid = @id');
    await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM projects_tech_stacks WHERE tech_stacksid = @id');
    // delete tech stack
    await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM tech_stacks WHERE id = @id');
    return true;
};
