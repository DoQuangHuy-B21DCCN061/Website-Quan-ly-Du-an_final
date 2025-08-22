const { poolPromise, sql } = require('../db');
const bcrypt = require('bcrypt');

exports.getAll = async () => {
    const pool = await poolPromise;
    const r = await pool.request().query(`
        SELECT e.id, e.name, e.email, e.phone_number, e.join_date,
            c.name AS center_name,
            a.username AS account_name,
            ts.tech_stacks
        FROM employees e
        LEFT JOIN centers_employees ce ON ce.employeesid = e.id
        LEFT JOIN centers c ON c.id = ce.centersid
        LEFT JOIN accounts a ON a.email = e.email
        OUTER APPLY (
            SELECT STRING_AGG(ts2.name, ',') AS tech_stacks
            FROM tech_stacks_employees tse
            JOIN tech_stacks ts2 ON ts2.id = tse.tech_stacksid
            WHERE tse.employeesid = e.id
        ) ts
        ORDER BY e.id
    `);
    return r.recordset.map(emp => ({
        ...emp,
        tech_stacks: emp.tech_stacks ? emp.tech_stacks.split(',') : []
    }));
};

exports.getById = async (id) => {
    const pool = await poolPromise;
    const r = await pool.request().input('id', sql.Int, id).query(`
        SELECT e.id, e.name, e.email, e.phone_number, e.join_date,
            c.id AS center_id,
            c.name AS center_name,
            a.username AS account_name
        FROM employees e
        LEFT JOIN centers_employees ce ON ce.employeesid = e.id
        LEFT JOIN centers c ON c.id = ce.centersid
        LEFT JOIN accounts a ON a.email = e.email
        WHERE e.id = @id
    `);
    if (r.recordset.length === 0) return null;
    const employee = r.recordset[0];
    // Get tech stack IDs
    const techStackResult = await pool.request()
        .input('employeesid', sql.Int, id)
        .query('SELECT tech_stacksid FROM tech_stacks_employees WHERE employeesid = @employeesid');
    employee.tech_stack_ids = techStackResult.recordset.map(ts => ts.tech_stacksid);
    return employee;
};

exports.create = async ({ name, email, phone_number, join_date, account, center_id, tech_stack_ids }) => {
    const pool = await poolPromise;
    let accountId = null;
    if (account && account.username && account.password) {
        const hashedPassword = await bcrypt.hash(account.password, 10);
        const accRes = await pool.request()
            .input('username', sql.VarChar, account.username)
            .input('password', sql.VarChar, hashedPassword)
            .input('email', sql.VarChar, email)
            .input('phone_number', sql.VarChar, phone_number)
            .input('name', sql.VarChar, name)
            .query('INSERT INTO accounts (username, password, email, phone_number, name) OUTPUT INSERTED.id VALUES (@username, @password, @email, @phone_number, @name)');
        accountId = accRes.recordset[0]?.id;
    }
    const empRes = await pool.request()
        .input('name', sql.VarChar, name)
        .input('email', sql.VarChar, email)
        .input('phone_number', sql.VarChar, phone_number)
        .input('join_date', sql.Date, join_date || null)
        .query('INSERT INTO employees (name, email, phone_number, join_date) OUTPUT INSERTED.id VALUES (@name,@email,@phone_number,@join_date)');
    const employeeId = empRes.recordset[0]?.id;
    if (center_id) {
        await pool.request()
            .input('centersid', sql.Int, center_id)
            .input('employeesid', sql.Int, employeeId)
            .query('INSERT INTO centers_employees (centersid, employeesid) VALUES (@centersid, @employeesid)');
    }
    if (Array.isArray(tech_stack_ids)) {
        for (const tsId of tech_stack_ids) {
            await pool.request()
                .input('tech_stacksid', sql.Int, tsId)
                .input('employeesid', sql.Int, employeeId)
                .input('exp', sql.Int, 0)
                .input('framework', sql.VarChar, '')
                .query('INSERT INTO tech_stacks_employees (tech_stacksid, employeesid, exp, framework) VALUES (@tech_stacksid, @employeesid, @exp, @framework)');
        }
    }
    return { message: 'Employee created', employeeId, accountId };
};

exports.update = async (id, { name, email, phone_number, join_date, center_id, tech_stack_ids }) => {
    const pool = await poolPromise;
    // Update employee basic info
    await pool.request()
        .input('id', sql.Int, id)
        .input('name', sql.VarChar, name)
        .input('email', sql.VarChar, email)
        .input('phone_number', sql.VarChar, phone_number)
        .input('join_date', sql.Date, join_date || null)
        .query('UPDATE employees SET name=@name, email=@email, phone_number=@phone_number, join_date=@join_date WHERE id=@id');
    // Update center relationship if provided
    if (center_id) {
        // Remove existing center relationship
        await pool.request()
            .input('employeesid', sql.Int, id)
            .query('DELETE FROM centers_employees WHERE employeesid = @employeesid');
        // Add new center relationship
        await pool.request()
            .input('centersid', sql.Int, center_id)
            .input('employeesid', sql.Int, id)
            .query('INSERT INTO centers_employees (centersid, employeesid) VALUES (@centersid, @employeesid)');
    }
    // Update tech stack relationships if provided
    if (Array.isArray(tech_stack_ids)) {
        // Remove existing tech stack relationships
        await pool.request()
            .input('employeesid', sql.Int, id)
            .query('DELETE FROM tech_stacks_employees WHERE employeesid = @employeesid');
        // Add new tech stack relationships
        for (const tsId of tech_stack_ids) {
            await pool.request()
                .input('tech_stacksid', sql.Int, tsId)
                .input('employeesid', sql.Int, id)
                .input('exp', sql.Int, 0)
                .input('framework', sql.VarChar, '')
                .query('INSERT INTO tech_stacks_employees (tech_stacksid, employeesid, exp, framework) VALUES (@tech_stacksid, @employeesid, @exp, @framework)');
        }
    }
    return { message: 'Employee updated' };
};

exports.remove = async (id) => {
    const pool = await poolPromise;
    // Validate employee exists
    const existsRes = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT id, email FROM employees WHERE id = @id');
    if (existsRes.recordset.length === 0) {
        const err = new Error('Employee not found');
        err.code = 'EMPLOYEE_NOT_FOUND';
        throw err;
    }
    const email = existsRes.recordset[0].email;
    // Block deletion if employee is in any unfinished project
    const unfinishedCheck = await pool.request()
        .input('employeeId', sql.Int, id)
        .query(`
            SELECT COUNT(*) AS cnt
            FROM projects_members pm
            JOIN projects p ON p.id = pm.projectsid
            LEFT JOIN project_status ps ON ps.id = p.project_statusid
            WHERE pm.employeesid = @employeeId
              AND COALESCE(ps.status, ps.name, 'Active') NOT IN (N'Completed', N'Hoàn thành', N'Done', N'Finished')
        `);
    if (unfinishedCheck.recordset[0].cnt > 0) {
        const err = new Error('Employee is in unfinished project(s)');
        err.code = 'EMPLOYEE_IN_UNFINISHED_PROJECT';
        throw err;
    }
    // Proceed with deletion in a transaction to satisfy FK constraints
    const transaction = new sql.Transaction(pool);
    try {
        await transaction.begin();
        const request = new sql.Request(transaction);
        // Remove dependent rows first
        await request.input('empId1', sql.Int, id)
            .query('DELETE FROM centers_employees WHERE employeesid = @empId1');
        await request.input('empId2', sql.Int, id)
            .query('DELETE FROM tech_stacks_employees WHERE employeesid = @empId2');
        await request.input('empId3', sql.Int, id)
            .query('DELETE FROM projects_members WHERE employeesid = @empId3');
        // Finally delete the employee
        await request.input('empId4', sql.Int, id)
            .query('DELETE FROM employees WHERE id = @empId4');
        // Xóa account liên quan (dựa vào email của nhân viên)
        if (email) {
            await request.input('accEmail', sql.VarChar, email)
                .query('DELETE FROM accounts WHERE email = @accEmail');
        }
        await transaction.commit();
        return { message: 'Deleted' };
    } catch (error) {
        if (transaction._aborted !== true) {
            try { await transaction.rollback(); } catch (_) {}
        }
        // Re-throw with a sanitized code if this is an FK error
        if (error && error.number === 547) {
            const err = new Error('Foreign key constraint violation');
            err.code = 'FK_CONSTRAINT';
            throw err;
        }
        throw error;
    }
};
