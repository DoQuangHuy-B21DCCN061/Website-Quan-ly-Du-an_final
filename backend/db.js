const sql = require('mssql');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

if (!process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_SERVER || !process.env.DB_DATABASE) {
    console.error('Missing database environment variables. Please check your .env file.');
    console.error('Required variables: DB_USER, DB_PASSWORD, DB_SERVER, DB_DATABASE');
    console.error('Current values:');
    console.error('DB_USER:', process.env.DB_USER);
    console.error('DB_PASSWORD:', process.env.DB_PASSWORD ? '***' : 'undefined');
    console.error('DB_SERVER:', process.env.DB_SERVER);
    console.error('DB_DATABASE:', process.env.DB_DATABASE);
    process.exit(1);
}

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    port: parseInt(process.env.DB_PORT, 10) || 1433,
    options: {
        encrypt: false,
        trustServerCertificate: true,
        enableArithAbort: true,
        requestTimeout: 30000,
        connectionTimeout: 30000
    }
};

console.log('Database configuration:');
console.log('Server:', process.env.DB_SERVER);
console.log('Database:', process.env.DB_DATABASE);
console.log('User:', process.env.DB_USER);
console.log('Port:', process.env.DB_PORT || 1433);

const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('✅ Connected to MSSQL successfully');
        return pool;
    })
    .catch(err => {
        console.error('❌ DB connection error:', err.message);
        console.error('Please check:');
        console.error('1. SQL Server is running');
        console.error('2. Database credentials are correct');
        console.error('3. Database exists and is accessible');
        console.error('4. Firewall settings allow connection');
        throw err;
    });


const query = async (queryString, params = []) => {
    try {
        const pool = await poolPromise;
        if (!pool) {
            throw new Error('Database connection not available');
        }
        
        const request = pool.request();
        
        params.forEach((param, index) => {
            request.input(`param${index + 1}`, param);
        });
        
        const result = await request.query(queryString);
        return result;
    } catch (error) {
        console.error('Query error:', error);
        throw error;
    }
};

module.exports = {
    sql,
    poolPromise,
    query
};
