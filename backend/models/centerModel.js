const { poolPromise, sql } = require('../db');

exports.getAllCenters = async () => {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM centers');
    return result.recordset;
};

exports.getCenterById = async (id) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM centers WHERE id = @id');
    return result.recordset[0];
};

exports.createCenter = async (center) => {
    const pool = await poolPromise;
    // Insert center
    await pool.request()
        .input('name', sql.VarChar(256), center.name)
        .input('description', sql.VarChar(sql.MAX), center.description || '')
        .query('INSERT INTO centers (name, description) VALUES (@name, @description)');
    // Get inserted center
    const result = await pool.request()
        .input('name', sql.VarChar(256), center.name)
        .query('SELECT TOP 1 * FROM centers WHERE name = @name ORDER BY id DESC');
    return result.recordset[0];
};

exports.updateCenter = async (id, center) => {
    const pool = await poolPromise;
    await pool.request()
        .input('id', sql.Int, id)
        .input('name', sql.VarChar(256), center.name)
        .input('description', sql.VarChar(sql.MAX), center.description || '')
        .query('UPDATE centers SET name = @name, description = @description WHERE id = @id');
    // Get updated center
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM centers WHERE id = @id');
    return result.recordset[0];
};

exports.deleteCenter = async (id) => {
    const pool = await poolPromise;
    // Check exists
    const checkResult = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT id FROM centers WHERE id = @id');
    if (checkResult.recordset.length === 0) return false;
    // Delete
    await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM centers WHERE id = @id');
    return true;
};
