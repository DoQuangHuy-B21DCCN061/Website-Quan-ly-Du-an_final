const { poolPromise, sql } = require('../db');

exports.getAll = async () => {
    const pool = await poolPromise;
    const result = await pool.request()
        .query(`
            SELECT 
                p.id, 
                p.name, 
                p.description, 
                p.clientsid, 
                p.project_typesid, 
                p.project_statusid,
                c.name AS client_name, 
                pt.name AS type_name, 
                ps.name AS status_name,
                (SELECT COUNT(*) FROM projects_members pm WHERE pm.projectsid = p.id) AS member_count
            FROM projects p
            LEFT JOIN clients c ON p.clientsid = c.id
            LEFT JOIN project_types pt ON p.project_typesid = pt.id
            LEFT JOIN project_status ps ON p.project_statusid = ps.id
            ORDER BY p.id DESC
        `);
    return result.recordset;
};

exports.getById = async (id) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query(`
            SELECT 
                p.*, 
                c.name AS client_name, 
                pt.name AS type_name, 
                ps.name AS status_name
            FROM projects p
            LEFT JOIN clients c ON p.clientsid = c.id
            LEFT JOIN project_types pt ON p.project_typesid = pt.id
            LEFT JOIN project_status ps ON p.project_statusid = ps.id
            WHERE p.id = @id
        `);
    if (result.recordset.length === 0) return null;
    return result.recordset[0];
};

exports.create = async ({ name, description, clientsid, project_typesid, project_statusid }) => {
    const pool = await poolPromise;
    // check if project name exists
    const checkResult = await pool.request()
        .input('name', sql.VarChar(256), name.trim())
        .query('SELECT id FROM projects WHERE name = @name');
    if (checkResult.recordset.length > 0) {
        throw new Error('Tên dự án đã tồn tại');
    }
    // add project
    await pool.request()
        .input('name', sql.VarChar(256), name.trim())
        .input('description', sql.VarChar(sql.MAX), description ? description.trim() : '')
        .input('clientsid', sql.Int, clientsid || null)
        .input('project_typesid', sql.Int, project_typesid || null)
        .input('project_statusid', sql.Int, project_statusid || null)
        .query(`
            INSERT INTO projects (name, description, clientsid, project_typesid, project_statusid)
            VALUES (@name, @description, @clientsid, @project_typesid, @project_statusid)
        `);
    // get project
    const result = await pool.request()
        .input('name', sql.VarChar(256), name.trim())
        .query(`SELECT TOP 1 * FROM projects WHERE name = @name ORDER BY id DESC`);
    return result.recordset[0];
};

exports.update = async (id, { name, description, clientsid, project_typesid, project_statusid }) => {
    const pool = await poolPromise;
    // check if project exists
    const checkResult = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT id FROM projects WHERE id = @id');
    if (checkResult.recordset.length === 0) {
        throw new Error('Dự án không tồn tại');
    }
    // check if project name exists in other project
    const nameCheckResult = await pool.request()
        .input('id', sql.Int, id)
        .input('name', sql.VarChar(256), name.trim())
        .query('SELECT id FROM projects WHERE name = @name AND id != @id');
    if (nameCheckResult.recordset.length > 0) {
        throw new Error('Tên dự án đã tồn tại ở dự án khác');
    }

    await pool.request()
        .input('id', sql.Int, id)
        .input('name', sql.VarChar(256), name.trim())
        .input('description', sql.VarChar(sql.MAX), description ? description.trim() : '')
        .input('clientsid', sql.Int, clientsid || null)
        .input('project_typesid', sql.Int, project_typesid || null)
        .input('project_statusid', sql.Int, project_statusid || null)
        .query(`
            UPDATE projects 
            SET name=@name, description=@description, clientsid=@clientsid,
                project_typesid=@project_typesid, project_statusid=@project_statusid 
            WHERE id=@id
        `);
    // get project
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM projects WHERE id = @id');
    return result.recordset[0];
};

exports.delete = async (id) => {
    const pool = await poolPromise;
    // check if project exists
    const checkResult = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT id FROM projects WHERE id = @id');
    if (checkResult.recordset.length === 0) return false;
    // delete dependencies
    await pool.request().input('id', sql.Int, id).query('DELETE FROM projects_members WHERE projectsid = @id');
    await pool.request().input('id', sql.Int, id).query('DELETE FROM milestones WHERE projectsid = @id');
    await pool.request().input('id', sql.Int, id).query('DELETE FROM projects_tech_stacks WHERE projectsid = @id');

    await pool.request().input('id', sql.Int, id).query('DELETE FROM projects WHERE id = @id');
    return true;
};

exports.getMembers = async (projectId) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('projectId', sql.Int, projectId)
        .query(`
            SELECT 
                pm.projectsid,
                pm.employeesid,
                pm.role,
                pm.join_date,
                pm.leave_date,
                pm.status,
                e.name,
                e.email,
                e.phone_number,
                c.name AS center_name
            FROM projects_members pm
            JOIN employees e ON pm.employeesid = e.id
            LEFT JOIN centers_employees ce ON e.id = ce.employeesid
            LEFT JOIN centers c ON ce.centersid = c.id
            WHERE pm.projectsid = @projectId
            ORDER BY e.name
        `);
    return result.recordset;
};

exports.addMember = async (projectId, employeeId, role = null, joinDate = null) => {
    const pool = await poolPromise;

    const projectCheck = await pool.request()
        .input('projectId', sql.Int, projectId)
        .query('SELECT id FROM projects WHERE id = @projectId');
    if (projectCheck.recordset.length === 0) {
        throw new Error('Dự án không tồn tại');
    }

    const employeeCheck = await pool.request()
        .input('employeeId', sql.Int, employeeId)
        .query('SELECT id FROM employees WHERE id = @employeeId');
    if (employeeCheck.recordset.length === 0) {
        throw new Error('Nhân viên không tồn tại');
    }
    // check if employee is already a member of this project
    const checkResult = await pool.request()
        .input('projectId', sql.Int, projectId)
        .input('employeeId', sql.Int, employeeId)
        .query('SELECT projectsid FROM projects_members WHERE projectsid = @projectId AND employeesid = @employeeId');
    if (checkResult.recordset.length > 0) {
        throw new Error('Nhân viên đã là thành viên của dự án này');
    }
    // add member
    await pool.request()
        .input('projectId', sql.Int, projectId)
        .input('employeeId', sql.Int, employeeId)
        .input('role', sql.VarChar(25), role || 'Member')
        .input('joinDate', sql.Date, joinDate || new Date())
        .query(`
            INSERT INTO projects_members (projectsid, employeesid, role, join_date, status)
            VALUES (@projectId, @employeeId, @role, @joinDate, 'Active')
        `);
    return { message: 'Thêm thành viên vào dự án thành công' };
};

exports.removeMember = async (projectId, employeeId) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('projectId', sql.Int, projectId)
        .input('employeeId', sql.Int, employeeId)
        .query('DELETE FROM projects_members WHERE projectsid = @projectId AND employeesid = @employeeId');
    return result.rowsAffected[0] > 0;
};

exports.updateMemberRole = async (projectId, employeeId, role) => {
    const pool = await poolPromise;
    // check if member exists
    const check = await pool.request()
        .input('projectId', sql.Int, projectId)
        .input('employeeId', sql.Int, employeeId)
        .query('SELECT 1 FROM projects_members WHERE projectsid = @projectId AND employeesid = @employeeId');
    if (check.recordset.length === 0) return false;
    const result = await pool.request()
        .input('projectId', sql.Int, projectId)
        .input('employeeId', sql.Int, employeeId)
        .input('role', sql.VarChar(25), role.trim())
        .query('UPDATE projects_members SET role = @role WHERE projectsid = @projectId AND employeesid = @employeeId');
    return result.rowsAffected[0] > 0;
};

