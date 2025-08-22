const projectService = require('../services/projectService');

exports.getAll = async (req, res) => {
    try {
        const projects = await projectService.getAll();
        res.json(projects);
    } catch (error) {
        console.error('Error in getAll projects:', error);
        res.status(500).json({ message: 'Lỗi khi tải danh sách dự án' });
    }
};

exports.getById = async (req, res) => {
    try {
        const projectId = parseInt(req.params.id);
        if (isNaN(projectId)) {
            return res.status(400).json({ message: 'ID dự án không hợp lệ' });
        }

        const project = await projectService.getById(projectId);
        if (!project) {
            return res.status(404).json({ message: 'Không tìm thấy dự án' });
        }
        res.json(project);
    } catch (error) {
        console.error('Error in getById project:', error);
        res.status(500).json({ message: 'Lỗi khi tải thông tin dự án' });
    }
};

exports.create = async (req, res) => {
    try {
        const { name, description, clientsid, project_typesid, project_statusid } = req.body;
        
        if (!name || name.trim() === '') {
            return res.status(400).json({ message: 'Tên dự án là bắt buộc' });
        }
        
        if (name.trim().length > 256) {
            return res.status(400).json({ message: 'Tên dự án không được vượt quá 256 ký tự' });
        }
        
        if (description && description.trim().length > 2048) {
            return res.status(400).json({ message: 'Mô tả dự án không được vượt quá 2048 ký tự' });
        }

        if (clientsid && (isNaN(clientsid) || parseInt(clientsid) < 1)) {
            return res.status(400).json({ message: 'ID khách hàng không hợp lệ' });
        }
        
        if (project_typesid && (isNaN(project_typesid) || parseInt(project_typesid) < 1)) {
            return res.status(400).json({ message: 'ID loại dự án không hợp lệ' });
        }

        if (project_statusid && (isNaN(project_statusid) || parseInt(project_statusid) < 1)) {
            return res.status(400).json({ message: 'ID trạng thái dự án không hợp lệ' });
        }
        
        const projectData = {
            name: name.trim(),
            description: description ? description.trim() : '',
            clientsid: clientsid ? parseInt(clientsid) : null,
            project_typesid: project_typesid ? parseInt(project_typesid) : null,
            project_statusid: project_statusid ? parseInt(project_statusid) : null
        };
        
        const newProject = await projectService.create(projectData);
        res.status(201).json({
            message: 'Tạo dự án thành công',
            project: newProject
        });
    } catch (error) {
        console.error('Error in create project:', error);
        res.status(400).json({ message: error.message || 'Lỗi khi tạo dự án' });
    }
};

exports.update = async (req, res) => {
    try {
        const projectId = parseInt(req.params.id);
        if (isNaN(projectId) || projectId < 1) {
            return res.status(400).json({ message: 'ID dự án không hợp lệ' });
        }

        const { name, description, clientsid, project_typesid, project_statusid } = req.body;
        
        if (!name || name.trim() === '') {
            return res.status(400).json({ message: 'Tên dự án là bắt buộc' });
        }
        
        if (name.trim().length > 256) {
            return res.status(400).json({ message: 'Tên dự án không được vượt quá 256 ký tự' });
        }
        
        if (description && description.trim().length > 2048) {
            return res.status(400).json({ message: 'Mô tả dự án không được vượt quá 2048 ký tự' });
        }
        
        if (clientsid && (isNaN(clientsid) || parseInt(clientsid) < 1)) {
            return res.status(400).json({ message: 'ID khách hàng không hợp lệ' });
        }
        
        if (project_typesid && (isNaN(project_typesid) || parseInt(project_typesid) < 1)) {
            return res.status(400).json({ message: 'ID loại dự án không hợp lệ' });
        }
        
        if (project_statusid && (isNaN(project_statusid) || parseInt(project_statusid) < 1)) {
            return res.status(400).json({ message: 'ID trạng thái dự án không hợp lệ' });
        }
        
        const projectData = {
            name: name.trim(),
            description: description ? description.trim() : '',
            clientsid: clientsid ? parseInt(clientsid) : null,
            project_typesid: project_typesid ? parseInt(project_typesid) : null,
            project_statusid: project_statusid ? parseInt(project_statusid) : null
        };
        
        const updatedProject = await projectService.update(projectId, projectData);
        res.json({
            message: 'Cập nhật dự án thành công',
            project: updatedProject
        });
    } catch (error) {
        console.error('Error in update project:', error);
        res.status(400).json({ message: error.message || 'Lỗi khi cập nhật dự án' });
    }
};

exports.delete = async (req, res) => {
    try {
        const projectId = parseInt(req.params.id);
        if (isNaN(projectId)) {
            return res.status(400).json({ message: 'ID dự án không hợp lệ' });
        }

        const deleted = await projectService.delete(projectId);
        if (!deleted) {
            return res.status(404).json({ message: 'Không tìm thấy dự án để xóa' });
        }
        res.json({ message: 'Xóa dự án thành công' });
    } catch (error) {
        console.error('Error in delete project:', error);
        res.status(400).json({ message: error.message || 'Lỗi khi xóa dự án' });
    }
};

exports.getMembers = async (req, res) => {
    try {
        const projectId = parseInt(req.params.projectId);
        if (isNaN(projectId)) {
            return res.status(400).json({ message: 'ID dự án không hợp lệ' });
        }

        const members = await projectService.getMembers(projectId);
        res.json(members);
    } catch (error) {
        console.error('Error in getMembers:', error);
        res.status(500).json({ message: 'Lỗi khi tải danh sách thành viên dự án' });
    }
};

exports.addMember = async (req, res) => {
    try {
        console.log('addMember called with:', { params: req.params, body: req.body });
        
        const projectId = parseInt(req.params.projectId);
        if (isNaN(projectId) || projectId < 1) {
            return res.status(400).json({ message: 'ID dự án không hợp lệ' });
        }

        const { employeeId, role, joinDate } = req.body;
        
        if (!employeeId) {
            return res.status(400).json({ message: 'ID nhân viên là bắt buộc' });
        }
        
        const parsedEmployeeId = parseInt(employeeId);
        if (isNaN(parsedEmployeeId) || parsedEmployeeId < 1) {
            return res.status(400).json({ message: 'ID nhân viên không hợp lệ' });
        }
        
        if (role && role.trim().length > 25) {
            return res.status(400).json({ message: 'Vai trò không được vượt quá 25 ký tự' });
        }
        
        if (joinDate) {
            const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
            if (!dateRegex.test(joinDate)) {
                return res.status(400).json({ message: 'Định dạng ngày không hợp lệ (YYYY-MM-DD)' });
            }
            
            const inputDate = new Date(joinDate);
            if (isNaN(inputDate.getTime())) {
                return res.status(400).json({ message: 'Ngày không hợp lệ' });
            }
            
            const today = new Date();
            if (inputDate > today) {
                return res.status(400).json({ message: 'Ngày tham gia không thể là ngày trong tương lai' });
            }
        }
        
        const result = await projectService.addMember(projectId, parsedEmployeeId, role, joinDate);
        res.json({
            message: 'Thêm thành viên vào dự án thành công',
            result
        });
    } catch (error) {
        console.error('Error in addMember:', error);
        res.status(400).json({ message: error.message || 'Lỗi khi thêm thành viên vào dự án' });
    }
};

exports.removeMember = async (req, res) => {
    try {
        const projectId = parseInt(req.params.projectId);
        const employeeId = parseInt(req.params.employeeId);
        
        if (isNaN(projectId) || isNaN(employeeId)) {
            return res.status(400).json({ message: 'ID dự án hoặc nhân viên không hợp lệ' });
        }
        
        const removed = await projectService.removeMember(projectId, employeeId);
        
        if (!removed) {
            return res.status(404).json({ message: 'Không tìm thấy thành viên trong dự án' });
        }
        
        res.json({ message: 'Xóa thành viên khỏi dự án thành công' });
    } catch (error) {
        console.error('Error in removeMember:', error);
        res.status(400).json({ message: error.message || 'Lỗi khi xóa thành viên khỏi dự án' });
    }
};

exports.updateMemberRole = async (req, res) => {
    try {
        const projectId = parseInt(req.params.projectId);
        const employeeId = parseInt(req.params.employeeId);
        const { role } = req.body;

        if (isNaN(projectId) || isNaN(employeeId)) {
            return res.status(400).json({ message: 'ID dự án hoặc nhân viên không hợp lệ' });
        }

        if (!role || role.trim() === '' || role.trim().length > 25) {
            return res.status(400).json({ message: 'Vai trò không hợp lệ (tối đa 25 ký tự)' });
        }

        const updated = await projectService.updateMemberRole(projectId, employeeId, role);
        if (!updated) {
            return res.status(404).json({ message: 'Không tìm thấy thành viên trong dự án' });
        }

        res.json({ message: 'Cập nhật vai trò thành công' });
    } catch (error) {
        console.error('Error in updateMemberRole:', error);
        res.status(400).json({ message: error.message || 'Lỗi khi cập nhật vai trò thành viên' });
    }
};

exports.findSuitableEmployees = async (req, res) => {
    try {
        const centerId = parseInt(req.params.centerId);
        const techStackId = parseInt(req.params.techStackId);
        const minExperienceMonths = parseInt(req.query.minExperienceMonths) || 0;
        
        if (isNaN(centerId) || isNaN(techStackId)) {
            return res.status(400).json({ message: 'ID trung tâm hoặc tech stack không hợp lệ' });
        }
        
        const employees = await projectService.findSuitableEmployees(
            centerId, 
            techStackId, 
            minExperienceMonths
        );
        
        res.json(employees);
    } catch (error) {
        console.error('Error in findSuitableEmployees:', error);
        res.status(500).json({ message: 'Lỗi khi tìm kiếm nhân viên phù hợp' });
    }
};

exports.getProjectStatsByCenter = async (req, res) => {
    try {
        const centerId = req.params.centerId ? parseInt(req.params.centerId) : null;
        
        if (centerId && isNaN(centerId)) {
            return res.status(400).json({ message: 'ID trung tâm không hợp lệ' });
        }
        
        const stats = await projectService.getProjectStatsByCenter(centerId);
        res.json(stats);
    } catch (error) {
        console.error('Error in getProjectStatsByCenter:', error);
        res.status(500).json({ message: 'Lỗi khi tải thống kê dự án' });
    }
};
