const { poolPromise, sql } = require('../db');

function calculateExperienceLevel(months) {
    if (months < 6) return { level: 'Junior', description: 'Mới bắt đầu (0-6 tháng)' };
    if (months < 12) return { level: 'Junior+', description: 'Có kinh nghiệm cơ bản (6-12 tháng)' };
    if (months < 24) return { level: 'Middle', description: 'Kinh nghiệm trung bình (1-2 năm)' };
    if (months < 48) return { level: 'Senior', description: 'Kinh nghiệm cao (2-4 năm)' };
    if (months < 72) return { level: 'Expert', description: 'Chuyên gia (4-6 năm)' };
    return { level: 'Master', description: 'Bậc thầy (6+ năm)' };
}

exports.getEmployeeExperience = async (employeeId) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('employeeId', sql.Int, employeeId)
        .query(`
            SELECT 
                tse.id,
                tse.tech_stacksid,
                tse.employeesid,
                tse.exp,
                tse.framework,
                ts.name AS tech_stack_name,
                ts.description AS tech_stack_description,
                ts.status AS tech_stack_status
            FROM tech_stacks_employees tse
            JOIN tech_stacks ts ON tse.tech_stacksid = ts.id
            WHERE tse.employeesid = @employeeId
            ORDER BY ts.name
        `);
    return result.recordset.map(item => ({
        ...item,
        experienceLevel: calculateExperienceLevel(item.exp)
    }));
};

exports.updateEmployeeExperience = async (employeeId, techStackId, months, framework = '') => {
    const pool = await poolPromise;
    // check if employee has experience with this tech stack
    const checkResult = await pool.request()
        .input('employeeId', sql.Int, employeeId)
        .input('techStackId', sql.Int, techStackId)
        .query(`
            SELECT id FROM tech_stacks_employees 
            WHERE employeesid = @employeeId AND tech_stacksid = @techStackId
        `);
    if (checkResult.recordset.length > 0) {
        // update experience
        await pool.request()
            .input('employeeId', sql.Int, employeeId)
            .input('techStackId', sql.Int, techStackId)
            .input('months', sql.Int, months)
            .input('framework', sql.VarChar, framework)
            .query(`
                UPDATE tech_stacks_employees 
                SET exp = @months, framework = @framework 
                WHERE employeesid = @employeeId AND tech_stacksid = @techStackId
            `);
    } else {
        // add new experience
        await pool.request()
            .input('employeeId', sql.Int, employeeId)
            .input('techStackId', sql.Int, techStackId)
            .input('months', sql.Int, months)
            .input('framework', sql.VarChar, framework)
            .query(`
                INSERT INTO tech_stacks_employees (tech_stacksid, employeesid, exp, framework)
                VALUES (@techStackId, @employeeId, @months, @framework)
            `);
    }
    return { 
        message: 'Experience updated successfully',
        experienceLevel: calculateExperienceLevel(months)
    };
};

exports.getEmployeesByCenterAndExperience = async (centerId, techStackId, minMonths = 0) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('centerId', sql.Int, centerId)
        .input('techStackId', sql.Int, techStackId)
        .input('minMonths', sql.Int, minMonths)
        .query(`
            SELECT 
                e.id,
                e.name,
                e.email,
                e.phone_number,
                e.join_date,
                c.name AS center_name,
                tse.exp AS experience_months,
                tse.framework,
                ts.name AS tech_stack_name
            FROM employees e
            JOIN centers_employees ce ON e.id = ce.employeesid
            JOIN centers c ON ce.centersid = c.id
            JOIN tech_stacks_employees tse ON e.id = tse.employeesid
            JOIN tech_stacks ts ON tse.tech_stacksid = ts.id
            WHERE ce.centersid = @centerId 
                AND tse.tech_stacksid = @techStackId
                AND tse.exp >= @minMonths
            ORDER BY tse.exp DESC, e.name
        `);
    return result.recordset.map(item => ({
        ...item,
        experienceLevel: calculateExperienceLevel(item.experience_months)
    }));
};

exports.getExperienceStatsByCenter = async (centerId) => {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('centerId', sql.Int, centerId)
        .query(`
            SELECT 
                ts.name AS tech_stack_name,
                COUNT(e.id) AS employee_count,
                AVG(tse.exp) AS avg_experience_months,
                MIN(tse.exp) AS min_experience_months,
                MAX(tse.exp) AS max_experience_months
            FROM centers_employees ce
            JOIN employees e ON ce.employeesid = e.id
            JOIN tech_stacks_employees tse ON e.id = tse.employeesid
            JOIN tech_stacks ts ON tse.tech_stacksid = ts.id
            WHERE ce.centersid = @centerId
            GROUP BY ts.id, ts.name
            ORDER BY ts.name
        `);
    return result.recordset.map(item => ({
        ...item,
        avg_experience_level: calculateExperienceLevel(Math.round(item.avg_experience_months))
    }));
};

exports.getAllTechStacks = async () => {
    const pool = await poolPromise;
    const result = await pool.request()
        .query('SELECT id, name, description, status FROM tech_stacks ORDER BY name');
    return result.recordset;
};
