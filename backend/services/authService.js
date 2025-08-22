const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { poolPromise, sql } = require('../db');
const authModel = require('../models/authModel');

const JWT_SECRET = process.env.JWT_SECRET || 'vmo-secret';

exports.registerUser = async ({ username, password, email, phone_number, name }) => {
    if (!username || !password) throw new Error('username and password required');

    // check if username exists
    const existing = await authModel.checkUsername(username);
    if (existing.recordset.length > 0) throw new Error('Username exists');

    const hashed = await bcrypt.hash(password, 10);

    // create employee
    const employeesid = await authModel.createEmployee(name || '', email || '', phone_number || '');

    // create account
    await authModel.createAccount(username, hashed, name || '', email || '', phone_number || '');

    const token = jwt.sign({ username, employeesid }, JWT_SECRET, { expiresIn: '1h' });
    return { message: 'Registered', token };
};

exports.loginUser = async ({ username, password }) => {
    if (!username || !password) throw new Error('username and password required');
    const result = await authModel.getAccountByUsername(username);
    if (result.recordset.length === 0) throw new Error('Invalid credentials');
    const acct = result.recordset[0];
    const ok = await bcrypt.compare(password, acct.password);
    if (!ok) throw new Error('Invalid credentials');
    const token = require('jsonwebtoken').sign({ username, accountId: acct.id }, JWT_SECRET, { expiresIn: '1h' });
    return { message: 'Logged in', token };
};
