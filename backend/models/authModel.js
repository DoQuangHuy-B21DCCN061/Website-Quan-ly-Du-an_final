const { poolPromise, sql } = require('../db');

exports.checkUsername = async (username) => {
    const pool = await poolPromise;
    return await pool.request()
        .input('username', sql.VarChar, username)
        .query('SELECT * FROM accounts WHERE username = @username');
};

exports.createEmployee = async (name, email, phone) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('name', sql.VarChar, name)
        .input('email', sql.VarChar, email)
        .input('phone', sql.VarChar, phone)
        .query(`INSERT INTO employees (name, email, phone_number, join_date)
            OUTPUT INSERTED.id
            VALUES (@name, @email, @phone, GETDATE())`);
    return result.recordset[0].id;
};

exports.createAccount = async (username, password, name, email, phone) => {
    const pool = await poolPromise;
    await pool.request()
        .input('username', sql.VarChar, username)
        .input('password', sql.VarChar, password)
        .input('name', sql.VarChar, name)
        .input('email', sql.VarChar, email)
        .input('phone', sql.VarChar, phone)
        .query(`INSERT INTO accounts (username, password, email, phone_number, name)
            VALUES (@username, @password, @email, @phone, @name)`);
};

exports.getAccountByUsername = async (username) => {
    const pool = await poolPromise;
    return await pool.request()
        .input('username', sql.VarChar, username)
        .query('SELECT * FROM accounts WHERE username = @username');
};
