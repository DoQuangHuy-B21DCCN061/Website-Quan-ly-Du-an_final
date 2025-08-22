export function loadProjectUI() {
    const content = document.getElementById("content");
    content.innerHTML = `
    <div style="display:flex; align-items:flex-start;">
        <div style="flex:1; padding:32px;">
            <div id="project-manage" style="max-width:1000px; margin-bottom:32px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
                    <h2 style="margin:0; color:#2c3e50;">Quản lý Dự án</h2>
                    <button id="btn-add-project" class="btn btn-primary">
                        <i class="fas fa-plus" style="margin-right:8px;"></i>Thêm dự án
                    </button>
                </div>
                
                <!-- Form thêm/sửa dự án -->
                <div id="project-form" style="display:none; margin-bottom:24px; border:1px solid #ccc; padding:16px; border-radius:8px; background:#f9f9f9;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                        <h3 style="margin:0;">Thêm/Sửa Dự án</h3>
                        <button id="close-project-form" class="btn btn-secondary">Đóng</button>
                    </div>
                    
                    <input type="hidden" id="project-id">
                    
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">
                        <div>
                            <label for="project-name" style="display:block;margin-bottom:8px;font-weight:600;color:#495057;">Tên dự án *</label>
                            <input type="text" id="project-name" placeholder="Nhập tên dự án" style="width:100%;padding:12px;border:2px solid #e9ecef;border-radius:8px;font-size:14px;transition:border-color 0.3s;">
                            <div id="project-name-error" style="color:#dc3545;font-size:12px;margin-top:4px;display:none;"></div>
                        </div>
                        <div>
                            <label for="project-client" style="display:block;margin-bottom:8px;font-weight:600;color:#495057;">Khách hàng</label>
                            <select id="project-client" style="width:100%;padding:12px;border:2px solid #e9ecef;border-radius:8px;font-size:14px;background:#fff;">
                                <option value="">Chọn khách hàng</option>
                            </select>
                        </div>
                    </div>
                    
                    <div style="margin-bottom:20px;">
                        <label for="project-description" style="display:block;margin-bottom:8px;font-weight:600;color:#495057;">Mô tả</label>
                        <textarea id="project-description" placeholder="Mô tả chi tiết về dự án" style="width:100%;padding:12px;border:2px solid #e9ecef;border-radius:8px;font-size:14px;height:100px;resize:vertical;font-family:inherit;"></textarea>
                        <div id="project-description-error" style="color:#dc3545;font-size:12px;margin-top:4px;display:none;"></div>
                    </div>
                    
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:24px;">
                        <div>
                            <label for="project-type" style="display:block;margin-bottom:8px;font-weight:600;color:#495057;">Loại dự án</label>
                            <select id="project-type" style="width:100%;padding:12px;border:2px solid #e9ecef;border-radius:8px;font-size:14px;background:#fff;">
                                <option value="">Chọn loại dự án</option>
                            </select>
                        </div>
                        <div>
                            <label for="project-status" style="display:block;margin-bottom:8px;font-weight:600;color:#495057;">Trạng thái</label>
                            <select id="project-status" style="width:100%;padding:12px;border:2px solid #e9ecef;border-radius:8px;font-size:14px;background:#fff;">
                                <option value="">Chọn trạng thái</option>
                            </select>
                        </div>
                    </div>
                    
                    <div style="display:flex;gap:12px;">
                        <button id="save-project" style="flex:1;background:#28a745;color:#fff;border:none;padding:14px 0;border-radius:8px;font-size:16px;cursor:pointer;font-weight:600;transition:background-color 0.3s;">Lưu dự án</button>
                        <button id="cancel-project" style="flex:1;background:#6c757d;color:#fff;border:none;padding:14px 0;border-radius:8px;font-size:16px;cursor:pointer;font-weight:600;transition:background-color 0.3s;">Hủy bỏ</button>
                    </div>
                </div>
                
                <!-- Form thêm nhân viên vào dự án -->
                <div id="add-member-form" style="display:none; margin-bottom:24px; border:1px solid #e9ecef; padding:24px; border-radius:12px; background:#f8f9fa; box-shadow:0 4px 6px rgba(0,0,0,0.1);">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                        <h3 style="margin:0;color:#2c3e50;">Thêm Nhân viên vào Dự án</h3>
                        <button id="close-member-form" style="background:none;border:none;font-size:20px;cursor:pointer;color:#6c757d;">&times;</button>
                    </div>
                    
                    <input type="hidden" id="current-project-id">
                    
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">
                        <div>
                            <label for="member-center" style="display:block;margin-bottom:8px;font-weight:600;color:#495057;">Trung tâm *</label>
                            <select id="member-center" style="width:100%;padding:12px;border:2px solid #e9ecef;border-radius:8px;font-size:14px;background:#fff;">
                                <option value="">Chọn trung tâm</option>
                            </select>
                        </div>
                        <div>
                            <label for="member-techstack" style="display:block;margin-bottom:8px;font-weight:600;color:#495057;">Tech Stack *</label>
                            <select id="member-techstack" style="width:100%;padding:12px;border:2px solid #e9ecef;border-radius:8px;font-size:14px;background:#fff;">
                                <option value="">Chọn tech stack</option>
                            </select>
                        </div>
                    </div>
                    
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">
                        <div>
                            <label for="member-min-experience" style="display:block;margin-bottom:8px;font-weight:600;color:#495057;">Kinh nghiệm tối thiểu (tháng)</label>
                            <input type="number" id="member-min-experience" min="0" value="0" style="width:100%;padding:12px;border:2px solid #e9ecef;border-radius:8px;font-size:14px;">
                        </div>
                        <div>
                            <label for="member-role" style="display:block;margin-bottom:8px;font-weight:600;color:#495057;">Vai trò</label>
                            <input type="text" id="member-role" placeholder="Vai trò trong dự án" style="width:100%;padding:12px;border:2px solid #e9ecef;border-radius:8px;font-size:14px;">
                        </div>
                    </div>
                    
                    <button id="search-suitable-employees" style="background:#17a2b8;color:#fff;border:none;padding:12px 24px;border-radius:8px;cursor:pointer;font-weight:600;margin-bottom:20px;transition:background-color 0.3s;">
                        <i class="fas fa-search" style="margin-right:8px;"></i>Tìm nhân viên phù hợp
                    </button>
                    
                    <div id="suitable-employees-list" style="display:none;margin-top:20px;">
                        <h4 style="color:#2c3e50;margin-bottom:16px;">Danh sách nhân viên phù hợp:</h4>
                        <div id="suitable-employees-container"></div>
                    </div>
                </div>
            </div>
            
            <div id="project-list">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                    <h3 style="margin:0; color:#2c3e50;">Danh sách Dự án</h3>
                    <div style="display:flex; gap:12px;">
                        <input type="text" id="project-search" placeholder="Tìm kiếm dự án..." style="padding:8px 12px;border:2px solid #e9ecef;border-radius:6px;font-size:14px;width:250px;">
                        <select id="project-status-filter" style="padding:8px 12px;border:2px solid #e9ecef;border-radius:6px;font-size:14px;background:#fff;">
                            <option value="">Tất cả trạng thái</option>
                        </select>
                    </div>
                </div>
                
                <div id="project-table-container" style="overflow-x:auto; border-radius:12px; box-shadow:0 4px 6px rgba(0,0,0,0.1);">
                    <table id="project-table" style="width:100%;border-collapse:collapse;background:white;">
                        <thead>
                            <tr style="background:linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                                <th style="padding:16px;text-align:left;border-bottom:2px solid #dee2e6;color:#fff;font-weight:600;">ID</th>
                                <th style="padding:16px;text-align:left;border-bottom:2px solid #dee2e6;color:#fff;font-weight:600;">Tên dự án</th>
                                <th style="padding:16px;text-align:left;border-bottom:2px solid #dee2e6;color:#fff;font-weight:600;">Khách hàng</th>
                                <th style="padding:16px;text-align:left;border-bottom:2px solid #dee2e6;color:#fff;font-weight:600;">Loại</th>
                                <th style="padding:16px;text-align:left;border-bottom:2px solid #dee2e6;color:#fff;font-weight:600;">Trạng thái</th>
                                <th style="padding:16px;text-align:left;border-bottom:2px solid #dee2e6;color:#fff;font-weight:600;">Số thành viên</th>
                                <th style="padding:16px;text-align:left;border-bottom:2px solid #dee2e6;color:#fff;font-weight:600;">Hành động</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
                
                <div id="project-loading" style="display:none; text-align:center; padding:40px; color:#6c757d;">
                    <div style="font-size:18px;">Đang tải danh sách dự án...</div>
                </div>
            </div>
        </div>
    </div>
    `;
    
    loadProjects();
    loadClients();
    loadProjectTypes();
    loadProjectStatuses();
    loadCenters();
    loadTechStacks();
    
    document.getElementById("btn-add-project").addEventListener("click", showAddProjectForm);
    document.getElementById("save-project").addEventListener("click", saveProject);
    document.getElementById("cancel-project").addEventListener("click", hideProjectForm);
    document.getElementById("close-project-form").addEventListener("click", hideProjectForm);
    document.getElementById("search-suitable-employees").addEventListener("click", searchSuitableEmployees);

    document.getElementById("project-search").addEventListener("input", filterProjects);
    document.getElementById("project-status-filter").addEventListener("change", filterProjects);

    document.getElementById("project-table").addEventListener("click", (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        const action = btn.getAttribute('data-action');
        const projectIdStr = btn.getAttribute('data-project-id');
        if (!action || !projectIdStr) return;
        const projectId = parseInt(projectIdStr);
        switch (action) {
            case 'edit':
                window.editProject(projectId);
                break;
            case 'add-member':
                window.addMemberToProject(projectId);
                break;
            case 'view-members':
                window.viewProjectMembers(projectId);
                break;
            case 'delete':
                window.deleteProject(projectId);
                break;
        }
    });

    function showAddProjectForm() {
        document.getElementById("project-form").style.display = "block";
        document.getElementById("project-id").value = "";
        clearProjectForm();
        document.getElementById("btn-add-project").textContent = "Thêm dự án mới";
        document.getElementById("btn-add-project").style.background = "#007bff";
    }

    function hideProjectForm() {
        document.getElementById("project-form").style.display = "none";
        clearProjectForm();
        clearProjectFormErrors();
        document.getElementById("btn-add-project").textContent = "Thêm dự án mới";
        document.getElementById("btn-add-project").style.background = "#007bff";
    }
    
    function hideMemberForm() {
        document.getElementById("add-member-form").style.display = "none";
        document.getElementById("suitable-employees-list").style.display = "none";
    }

    function clearProjectForm() {
        document.getElementById("project-name").value = "";
        document.getElementById("project-description").value = "";
        document.getElementById("project-client").value = "";
        document.getElementById("project-type").value = "";
        document.getElementById("project-status").value = "";
    }
    
    function clearProjectFormErrors() {
        document.getElementById("project-name-error").style.display = "none";
        document.getElementById("project-description-error").style.display = "none";
    }

    function loadClients() {
        fetch("/api/clients")
            .then(res => {
                if (!res.ok) throw new Error('Lỗi khi tải danh sách khách hàng');
                return res.json();
            })
            .then(data => {
                const select = document.getElementById("project-client");
                select.innerHTML = '<option value="">Chọn khách hàng</option>';
                data.forEach(client => {
                    const option = document.createElement("option");
                    option.value = client.id;
                    option.textContent = client.name;
                    select.appendChild(option);
                });
            })
            .catch(error => {
                console.error("Error loading clients:", error);
                showNotification('Lỗi khi tải danh sách khách hàng', 'error');
            });
    }

    function loadProjectTypes() {
        fetch("/api/project-types")
            .then(res => {
                if (!res.ok) throw new Error('Lỗi khi tải loại dự án');
                return res.json();
            })
            .then(data => {
                const select = document.getElementById("project-type");
                select.innerHTML = '<option value="">Chọn loại dự án</option>';
                data.forEach(type => {
                    const option = document.createElement("option");
                    option.value = type.id;
                    option.textContent = type.name;
                    select.appendChild(option);
                });
            })
            .catch(error => {
                console.error("Error loading project types:", error);
                showNotification('Lỗi khi tải loại dự án', 'error');
            });
    }

    function loadProjectStatuses() {
        console.log('Loading project statuses...');
        fetch("/api/project-statuses")
            .then(res => {
                console.log('Response status:', res.status);
                if (!res.ok) throw new Error('Lỗi khi tải trạng thái dự án');
                return res.json();
            })
            .then(data => {
                console.log('Project statuses data:', data);
                const select = document.getElementById("project-status");
                const filterSelect = document.getElementById("project-status-filter");
                
                console.log('Project status select element:', select);
                console.log('Project status filter element:', filterSelect);
                
                if (select) {
                    select.innerHTML = '<option value="">Chọn trạng thái</option>';
                    data.forEach(status => {
                        const option = document.createElement("option");
                        option.value = status.id;
                        option.textContent = status.name;
                        select.appendChild(option);
                    });
                    console.log('Project status select populated with', data.length, 'options');
                }
                
                if (filterSelect) {
                    filterSelect.innerHTML = '<option value="">Tất cả trạng thái</option>';
                    data.forEach(status => {
                        const option = document.createElement("option");
                        option.value = status.id;
                        option.textContent = status.name;
                        filterSelect.appendChild(option);
                    });
                    console.log('Project status filter populated with', data.length, 'options');
                }
            })
            .catch(error => {
                console.error("Error loading project statuses:", error);
                showNotification('Lỗi khi tải trạng thái dự án', 'error');
            });
    }

    function loadCenters() {
        fetch("/api/centers")
            .then(res => {
                if (!res.ok) throw new Error('Lỗi khi tải danh sách trung tâm');
                return res.json();
            })
            .then(data => {
                const select = document.getElementById("member-center");
                select.innerHTML = '<option value="">Chọn trung tâm</option>';
                data.forEach(center => {
                    const option = document.createElement("option");
                    option.value = center.id;
                    option.textContent = center.name;
                    select.appendChild(option);
                });
            })
            .catch(error => {
                console.error("Error loading centers:", error);
                showNotification('Lỗi khi tải danh sách trung tâm', 'error');
            });
    }

    function loadTechStacks() {
        fetch("/api/experience/techstacks")
            .then(res => {
                if (!res.ok) throw new Error('Lỗi khi tải danh sách tech stack');
                return res.json();
            })
            .then(data => {
                const select = document.getElementById("member-techstack");
                select.innerHTML = '<option value="">Chọn tech stack</option>';
                data.forEach(ts => {
                    const option = document.createElement("option");
                    option.value = ts.id;
                    option.textContent = ts.name;
                    select.appendChild(option);
                });
            })
            .catch(error => {
                console.error("Error loading tech stacks:", error);
                showNotification('Lỗi khi tải danh sách tech stack', 'error');
            });
    }

    function validateProjectForm() {
        let isValid = true;
        clearProjectFormErrors();
        
        const name = document.getElementById("project-name").value.trim();
        const description = document.getElementById("project-description").value.trim();
        
        if (!name) {
            document.getElementById("project-name-error").textContent = "Tên dự án là bắt buộc";
            document.getElementById("project-name-error").style.display = "block";
            isValid = false;
        } else if (name.length > 256) {
            document.getElementById("project-name-error").textContent = "Tên dự án không được vượt quá 256 ký tự";
            document.getElementById("project-name-error").style.display = "block";
            isValid = false;
        }
        
        if (description && description.length > 2048) {
            document.getElementById("project-description-error").textContent = "Mô tả dự án không được vượt quá 2048 ký tự";
            document.getElementById("project-description-error").style.display = "block";
            isValid = false;
        }
        
        return isValid;
    }

    function saveProject() {
        if (!validateProjectForm()) {
            return;
        }
        
        const id = document.getElementById("project-id").value;
        const project = {
            name: document.getElementById("project-name").value.trim(),
            description: document.getElementById("project-description").value.trim(),
            clientsid: document.getElementById("project-client").value || null,
            project_typesid: document.getElementById("project-type").value || null,
            project_statusid: document.getElementById("project-status").value || null
        };

        const method = id ? "PUT" : "POST";
        const url = id ? `/api/projects/${id}` : "/api/projects";

        const saveBtn = document.getElementById("save-project");
        const originalText = saveBtn.textContent;
        saveBtn.textContent = "Đang lưu...";
        saveBtn.disabled = true;

        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(project)
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => {
                    throw new Error(err.message || "Lỗi khi lưu dự án");
                });
            }
            return response.json();
        })
        .then((data) => {
            hideProjectForm();
            loadProjects();
            showNotification(id ? "Cập nhật dự án thành công!" : "Thêm dự án thành công!", "success");
        })
        .catch(error => {
            showNotification(`Lỗi: ${error.message}`, "error");
        })
        .finally(() => {
            saveBtn.textContent = originalText;
            saveBtn.disabled = false;
        });
    }

    function loadProjects() {
        const loadingDiv = document.getElementById("project-loading");
        const tableContainer = document.getElementById("project-table-container");
        
        loadingDiv.style.display = "block";
        tableContainer.style.display = "none";
        
        fetch("/api/projects")
            .then(res => {
                if (!res.ok) throw new Error('Lỗi khi tải danh sách dự án');
                return res.json();
            })
            .then(data => {
                const tbody = document.querySelector("#project-table tbody");
                tbody.innerHTML = "";
                
                if (data.length > 0) {
                    data.forEach(project => {
                        const row = document.createElement("tr");
                        row.style.borderBottom = "1px solid #e9ecef";
                        row.id = `project-row-${project.id}`;
                        if (typeof project.project_statusid !== 'undefined') {
                            row.dataset.statusId = String(project.project_statusid || '');
                        }
                        row.innerHTML = `
                            <td style="padding:16px;font-weight:600;color:#495057;">${project.id}</td>
                            <td style="padding:16px;font-weight:500;color:#2c3e50;">${project.name}</td>
                            <td style="padding:16px;color:#6c757d;">${project.client_name || '-'}</td>
                            <td style="padding:16px;color:#6c757d;">${project.type_name || '-'}</td>
                            <td style="padding:16px;">
                                <span class="status-badge" style="padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600;background:#e9ecef;color:#495057;">
                                    ${project.status_name || '-'}
                                </span>
                            </td>
                            <td style="padding:16px;text-align:center;color:#6c757d;">${project.member_count || 0}</td>
                            <td style="padding:16px;">
                                <div style="display:flex;gap:8px;">
                                    <button class="btn btn-secondary" data-action="edit" data-project-id="${project.id}" title="Sửa dự án">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button class="btn btn-primary" data-action="add-member" data-project-id="${project.id}" title="Thêm nhân viên">
                                        <i class="fas fa-user-plus"></i>
                                    </button>
                                    <button class="btn btn-primary" data-action="view-members" data-project-id="${project.id}" title="Xem thành viên">
                                        <i class="fas fa-users"></i>
                                    </button>
                                    <button class="btn btn-secondary" data-action="delete" data-project-id="${project.id}" title="Xóa dự án">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        `;
                        tbody.appendChild(row);
                    });
                } else {
                    tbody.innerHTML = '<tr><td colspan="7" style="padding:40px;text-align:center;color:#6c757d;font-style:italic;">Chưa có dự án nào</td></tr>';
                }
                
                loadingDiv.style.display = "none";
                tableContainer.style.display = "block";
            })
            .catch(error => {
                console.error("Error fetching projects:", error);
                document.querySelector("#project-table tbody").innerHTML = '<tr><td colspan="7" style="padding:40px;text-align:center;color:#dc3545;">Lỗi khi tải danh sách dự án</td></tr>';
                loadingDiv.style.display = "none";
                tableContainer.style.display = "block";
                showNotification('Lỗi khi tải danh sách dự án', 'error');
            });
    }

    function filterProjects() {
        const searchTerm = document.getElementById("project-search").value.toLowerCase();
        const statusFilter = document.getElementById("project-status-filter").value;
        const rows = document.querySelectorAll("#project-table tbody tr");

        rows.forEach(row => {
            const name = row.cells[1]?.textContent.toLowerCase() || '';
            const rowStatusId = row.dataset.statusId || '';
            const matchesSearch = name.includes(searchTerm);
            const matchesStatus = !statusFilter || statusFilter === rowStatusId;
            row.style.display = matchesSearch && matchesStatus ? '' : 'none';
        });
    }

    function searchSuitableEmployees() {
        const centerId = document.getElementById("member-center").value;
        const techStackId = document.getElementById("member-techstack").value;
        const minExperience = document.getElementById("member-min-experience").value;

        if (!centerId || !techStackId) {
            showNotification("Vui lòng chọn trung tâm và tech stack!", "warning");
            return;
        }

        const searchBtn = document.getElementById("search-suitable-employees");
        const originalText = searchBtn.textContent;
        searchBtn.textContent = "Đang tìm kiếm...";
        searchBtn.disabled = true;

        fetch(`/api/experience/center/${centerId}/techstack/${techStackId}?minMonths=${minExperience}`)
            .then(res => {
                if (!res.ok) throw new Error('Lỗi khi tìm kiếm nhân viên');
                return res.json();
            })
            .then(data => {
                const container = document.getElementById("suitable-employees-container");
                const listDiv = document.getElementById("suitable-employees-list");
                
                if (data.length > 0) {
                    let html = '<div style="max-height:400px;overflow-y:auto;">';
                    data.forEach(emp => {
                        html += `
                            <div style="border:1px solid #e9ecef;margin:12px 0;padding:16px;border-radius:8px;background:#ffffff;box-shadow:0 2px 4px rgba(0,0,0,0.1);">
                                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
                                    <h5 style="margin:0;color:#2c3e50;">${emp.name}</h5>
                                    <button onclick="addEmployeeToProject(${emp.id})" style="background:#28a745;color:#fff;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;transition:background-color 0.3s;">
                                        <i class="fas fa-plus" style="margin-right:6px;"></i>Thêm vào dự án
                                    </button>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:14px;color:#6c757d;">
                                    <div><strong>Email:</strong> ${emp.email}</div>
                                    <div><strong>Trung tâm:</strong> ${emp.center_name}</div>
                                    <div><strong>Tech Stack:</strong> ${emp.tech_stack_name}</div>
                                    <div><strong>Kinh nghiệm:</strong> ${emp.experience_months} tháng (${emp.experienceLevel?.level || 'N/A'})</div>
                                </div>
                            </div>
                        `;
                    });
                    html += '</div>';
                    container.innerHTML = html;
                    listDiv.style.display = "block";
                } else {
                    container.innerHTML = '<div style="text-align:center;padding:20px;color:#6c757d;font-style:italic;">Không tìm thấy nhân viên phù hợp</div>';
                    listDiv.style.display = "block";
                }
            })
            .catch(error => {
                console.error("Error searching suitable employees:", error);
                showNotification("Lỗi khi tìm kiếm nhân viên phù hợp!", "error");
            })
            .finally(() => {
                searchBtn.textContent = originalText;
                searchBtn.disabled = false;
            });
    }

    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            z-index: 1000;
            max-width: 400px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        switch(type) {
            case 'success':
                notification.style.background = '#28a745';
                break;
            case 'error':
                notification.style.background = '#dc3545';
                break;
            case 'warning':
                notification.style.background = '#ffc107';
                notification.style.color = '#000';
                break;
            default:
                notification.style.background = '#17a2b8';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    window.editProject = function (id) {
        fetch(`/api/projects/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Lỗi khi tải thông tin dự án');
                return res.json();
            })
            .then(project => {
                document.getElementById("project-id").value = project.id;
                document.getElementById("project-name").value = project.name;
                document.getElementById("project-description").value = project.description || "";
                document.getElementById("project-client").value = project.clientsid || "";
                document.getElementById("project-type").value = project.project_typesid || "";
                document.getElementById("project-status").value = project.project_statusid || "";
                
                document.getElementById("project-form").style.display = "block";
                document.getElementById("btn-add-project").textContent = "Cập nhật dự án";
                document.getElementById("btn-add-project").style.background = "#fd7e14";
            })
            .catch(error => {
                console.error("Error fetching project:", error);
                showNotification("Lỗi khi tải thông tin dự án!", "error");
            });
    };

    window.addMemberToProject = function (projectId) {
        document.getElementById("current-project-id").value = projectId;
        document.getElementById("add-member-form").style.display = "block";
        document.getElementById("suitable-employees-list").style.display = "none";
    };

    window.addEmployeeToProject = function (employeeId) {
        const projectId = parseInt(document.getElementById("current-project-id").value);
        const role = document.getElementById("member-role").value;
        const parsedEmployeeId = parseInt(employeeId);

        if (isNaN(projectId) || isNaN(parsedEmployeeId)) {
            showNotification("ID dự án hoặc nhân viên không hợp lệ!", "error");
            return;
        }

        fetch(`/api/projects/${projectId}/members`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ employeeId: parsedEmployeeId, role, joinDate: new Date().toISOString().split('T')[0] })
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => {
                    throw new Error(err.message || "Lỗi khi thêm thành viên");
                });
            }
            return response.json();
        })
        .then(() => {
            showNotification("Thêm nhân viên vào dự án thành công!", "success");
            document.getElementById("add-member-form").style.display = "none";
            loadProjects();
        })
        .catch(error => {
            showNotification(`Lỗi: ${error.message}`, "error");
        });
    };

    window.viewProjectMembers = function (projectId) {
        const contentRoot = document.getElementById('content');
        contentRoot.innerHTML = `
            <div style="padding:32px;">
                <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;\">
                    <h2 style=\"margin:0;\">Thành viên dự án</h2>
                    <button id=\"btn-back-to-projects\" class=\"btn btn-secondary\">Quay lại danh sách</button>
                </div>
                <div id=\"project-info\" style=\"margin-bottom:8px;color:#6c757d;\"></div>
                <div id=\"members-loading\" style=\"padding:8px;color:#6c757d;\">Đang tải danh sách thành viên...</div>
                <div id=\"members-container\" style=\"display:none;\">
                    <table class=\"table\">
                        <thead><tr><th>ID NV</th><th>Tên</th><th>Email</th><th>Trung tâm</th><th>Vai trò</th><th>Hành động</th></tr></thead>
                        <tbody id=\"members-tbody\"></tbody>
                    </table>
                </div>
            </div>
        `;

        document.getElementById('btn-back-to-projects').addEventListener('click', () => {
            loadProjectUI();
        });

        fetch(`/api/projects/${projectId}`)
            .then(r => r.ok ? r.json() : null)
            .then(p => {
                if (p) {
                    const info = document.getElementById('project-info');
                    info.textContent = `Dự án #${p.id}: ${p.name}`;
                }
            })
            .catch(() => {});

        fetch(`/api/projects/${projectId}/members`)
            .then(res => { if (!res.ok) throw new Error('Lỗi khi tải danh sách thành viên'); return res.json(); })
            .then(members => {
                const loading = document.getElementById('members-loading');
                const container = document.getElementById('members-container');
                const tbody = document.getElementById('members-tbody');
                loading.style.display = 'none';
                container.style.display = 'block';
                tbody.innerHTML = '';
                if (!Array.isArray(members) || members.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="6" style="color:#6c757d; padding:8px; text-align:center;">Chưa có thành viên nào</td></tr>';
                    return;
                }
                members.forEach(m => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${m.employeesid}</td>
                        <td>${m.name || ''}</td>
                        <td>${m.email || ''}</td>
                        <td>${m.center_name || ''}</td>
                        <td><input id=\"member-role-${m.employeesid}\" class=\"form-control\" type=\"text\" value=\"${m.role || ''}\" style=\"max-width:180px;\"></td>
                        <td>
                            <button class=\"btn btn-success\" onclick=\"updateProjectMemberRole(${projectId}, ${m.employeesid})\">Cập nhật</button>
                            <button class=\"btn btn-secondary\" onclick=\"removeProjectMember(${projectId}, ${m.employeesid})\">Xóa</button>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });
            })
            .catch(err => {
                const loading = document.getElementById('members-loading');
                loading.textContent = err.message;
                loading.style.color = '#dc3545';
            });
    };

    window.updateProjectMemberRole = function (projectId, employeeId) {
        const input = document.getElementById(`member-role-${employeeId}`);
        if (!input) return;
        const role = input.value.trim();
        if (role.length === 0 || role.length > 25) {
            showNotification('Vai trò không hợp lệ (1-25 ký tự)', 'warning');
            return;
        }
        fetch(`/api/projects/${projectId}/members/${employeeId}/role`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ role })
        })
        .then(res => { if (!res.ok) return res.json().then(e => { throw new Error(e.message || 'Cập nhật vai trò thất bại'); }); return res.json(); })
        .then(() => showNotification('Cập nhật vai trò thành công', 'success'))
        .catch(err => showNotification(err.message, 'error'));
    };

    window.removeProjectMember = function (projectId, employeeId) {
        if (!confirm('Bạn có chắc muốn xóa nhân viên này khỏi dự án?')) return;
        fetch(`/api/projects/${projectId}/members/${employeeId}`, { method: 'DELETE' })
            .then(res => { if (!res.ok) return res.json().then(e => { throw new Error(e.message || 'Xóa thành viên thất bại'); }); return res.json(); })
            .then(() => { showNotification('Xóa thành viên thành công', 'success'); viewProjectMembers(projectId); })
            .catch(err => showNotification(err.message, 'error'));
    };

    window.deleteProject = function (id) {
        if (confirm("Bạn có chắc chắn muốn xóa dự án này? Hành động này không thể hoàn tác!")) {
            fetch(`/api/projects/${id}`, { method: "DELETE" })
                .then(response => {
                    if (!response.ok) {
                        return response.json().then(err => {
                            throw new Error(err.message || "Lỗi khi xóa dự án");
                        });
                    }
                    return response.json();
                })
                .then(() => {
                    loadProjects();
                    showNotification("Xóa dự án thành công!", "success");
                })
                .catch(error => {
                    showNotification(`Lỗi: ${error.message}`, "error");
                });
        }
    };
}
