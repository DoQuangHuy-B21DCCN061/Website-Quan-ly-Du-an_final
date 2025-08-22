const { poolPromise, sql } = require('../db');

exports.getAllClients = async () => {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM clients');
    return result.recordset;
};

exports.getClientById = async (id) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM clients WHERE id = @id');
    return result.recordset[0];
};

exports.createClient = async (client) => {
    const pool = await poolPromise;
    // Insert client
    await pool.request()
        .input('name', sql.VarChar(256), client.name)
        .input('phone_number', sql.VarChar(20), client.phone_number || '')
        .input('email', sql.VarChar(256), client.email)
        .query('INSERT INTO clients (name, phone_number, email) VALUES (@name, @phone_number, @email)');
    // Get inserted client
    const result = await pool.request()
        .input('name', sql.VarChar(256), client.name)
        .input('email', sql.VarChar(256), client.email)
        .query('SELECT TOP 1 * FROM clients WHERE name = @name AND email = @email ORDER BY id DESC');
    return result.recordset[0];
};

exports.updateClient = async (id, client) => {
    const pool = await poolPromise;
    await pool.request()
        .input('id', sql.Int, id)
        .input('name', sql.VarChar(256), client.name)
        .input('phone_number', sql.VarChar(20), client.phone_number || '')
        .input('email', sql.VarChar(256), client.email)
        .query('UPDATE clients SET name = @name, phone_number = @phone_number, email = @email WHERE id = @id');
    // Get updated client
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM clients WHERE id = @id');
    return result.recordset[0];
};

exports.deleteClient = async (id) => {
    const pool = await poolPromise;
    // Check exists
    const checkResult = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT id FROM clients WHERE id = @id');
    if (checkResult.recordset.length === 0) return false;
    // Delete
    await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM clients WHERE id = @id');
    return true;
};
